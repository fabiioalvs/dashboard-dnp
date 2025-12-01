import { useState, useMemo } from 'react';
import { PrintStats, Store } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { parseISO, isWithinInterval } from 'date-fns';
import { API_ENDPOINTS } from '@/config/api';
import { exportProductsToExcel, exportHistoryToExcel } from '@/utils/exportToExcel';

export default function Dashboard() {
  const [stores] = useState<Store[]>([
    { name: 'Grande Circular', path: 'grandecircular' },
    { name: 'Nova Cidade', path: 'novacidade' },
    { name: 'Studio 5', path: 'studio5' },
  ]);

  const [selectedStore, setSelectedStore] = useState<string>('');
  const [allStats, setAllStats] = useState<PrintStats[]>([]);
  const [storeStats, setStoreStats] = useState<Record<string, PrintStats[]>>({});
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const loadStoreData = async (storePath: string) => {
    if (!storePath || storeStats[storePath]) {
      setAllStats(storeStats[storePath] || []);
      return;
    }

    setLoading(true);
    try {
      // Busca todos os dados da API (sem paginação inicial, pega tudo)
      const allData: PrintStats[] = [];
      let page = 1;
      let hasMore = true;

      while (hasMore) {
        const response = await fetch(`${API_ENDPOINTS.dnp(storePath)}?page=${page}&limit=1000`);
        if (!response.ok) {
          throw new Error('Erro ao carregar dados da API');
        }

        const result = await response.json();
        allData.push(...result.data);

        hasMore = result.pagination.hasNextPage;
        page++;
      }

      setStoreStats(prev => ({ ...prev, [storePath]: allData }));
      setAllStats(allData);
    } catch (error) {
      console.error('Erro ao carregar dados da loja:', error);
      alert(`Erro ao carregar dados da loja ${storePath}. Verifique se a API está rodando e os dados existem.`);
    } finally {
      setLoading(false);
    }
  };

  const handleStoreChange = (storePath: string) => {
    setSelectedStore(storePath);
    if (storePath) {
      loadStoreData(storePath);
    } else {
      setAllStats([]);
    }
  };


  const filteredStats = useMemo(() => {
    let filtered = [...allStats];

    if (startDate && endDate) {
      filtered = filtered.filter((stat) => {
        try {
          const statDate = parseISO(stat.Date.split('/').reverse().join('-'));
          const start = parseISO(startDate);
          const end = parseISO(endDate);
          return isWithinInterval(statDate, { start, end });
        } catch {
          return true;
        }
      });
    }

    return filtered;
  }, [allStats, startDate, endDate]);

  const summary = useMemo(() => {
    const totalPrints = filteredStats.reduce((sum, stat) => sum + stat.Quantity, 0);
    const totalRevenue = filteredStats.reduce((sum, stat) => sum + stat.Price, 0);
    const totalOrders = new Set(filteredStats.map(stat => stat.OrderNumber)).size;
    const avgDuration = filteredStats.length > 0
      ? filteredStats.reduce((sum, stat) => sum + stat.OrderDurationInSeconds, 0) / filteredStats.length
      : 0;

    const productCounts: Record<string, number> = {};
    filteredStats.forEach(stat => {
      productCounts[stat.Product] = (productCounts[stat.Product] || 0) + stat.Quantity;
    });

    return {
      totalPrints,
      totalRevenue,
      totalOrders,
      avgDuration: Math.round(avgDuration),
      productCounts,
    };
  }, [filteredStats]);

  const productBreakdown = useMemo(() => {
    return Object.entries(summary.productCounts)
      .map(([product, count]) => ({ product, count }))
      .sort((a, b) => b.count - a.count);
  }, [summary.productCounts]);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard DNP</h1>
          <p className="text-muted-foreground">Análise de Impressões</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Loja</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={selectedStore} onChange={(e) => handleStoreChange(e.target.value)} disabled={loading}>
              <option value="">Selecione uma Loja</option>
              {stores.map((store) => (
                <option key={store.path} value={store.path}>
                  {store.name}
                </option>
              ))}
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Início</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Fim</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total de Impressões</CardTitle>
            <CardDescription>Quantidade total</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.totalPrints}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total de Pedidos</CardTitle>
            <CardDescription>Número de pedidos únicos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.totalOrders}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Receita Total</CardTitle>
            <CardDescription>Valor total em reais</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              R$ {summary.totalRevenue.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tempo Médio</CardTitle>
            <CardDescription>Duração média por pedido</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{summary.avgDuration}s</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Produtos Mais Impressos</CardTitle>
              <CardDescription>Breakdown por tipo de produto</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const storeName = stores.find(s => s.path === selectedStore)?.name || selectedStore;
                exportProductsToExcel(productBreakdown, storeName);
              }}
              disabled={productBreakdown.length === 0}
            >
              Exportar Excel
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead className="text-right">Quantidade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productBreakdown.map((item) => (
                <TableRow key={item.product}>
                  <TableCell className="font-medium">{item.product}</TableCell>
                  <TableCell className="text-right">{item.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Histórico de Impressões</CardTitle>
              <CardDescription>
                Mostrando {filteredStats.length} registros
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const storeName = stores.find(s => s.path === selectedStore)?.name || selectedStore;
                exportHistoryToExcel(filteredStats, storeName);
              }}
              disabled={filteredStats.length === 0}
            >
              Exportar Excel
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Pedido</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>Tipo de Papel</TableHead>
                <TableHead>Impressora</TableHead>
                <TableHead>Duração</TableHead>
                <TableHead className="text-right">Preço</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStats.slice(0, 100).map((stat) => (
                <TableRow key={stat.ID}>
                  <TableCell>{stat.Date}</TableCell>
                  <TableCell>{stat.Time}</TableCell>
                  <TableCell>{stat.OrderNumber}</TableCell>
                  <TableCell>{stat.Product}</TableCell>
                  <TableCell>{stat.Quantity}</TableCell>
                  <TableCell>{stat.PaperTypeName}</TableCell>
                  <TableCell>{stat.PrinterModel}</TableCell>
                  <TableCell>{stat.OrderDurationInSeconds}s</TableCell>
                  <TableCell className="text-right">
                    R$ {stat.Price.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
