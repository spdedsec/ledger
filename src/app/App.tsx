import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, NavLink } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme, Box, Drawer, List, ListItemButton, ListItemText, AppBar, Toolbar, Typography, IconButton, Container, Paper, Stack, Chip, alpha, TextField, MenuItem, FormControlLabel, Switch, Divider } from '@mui/material';
import { Menu as MenuIcon, Dashboard as DashboardIcon, ReceiptLong as ReceiptLongIcon, Category as CategoryIcon, AccountBalanceWallet as BudgetIcon, Insights as InsightsIcon, Repeat as RepeatIcon, Settings as SettingsIcon, Brightness4, Brightness7 } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { seedData } from '../services/seed';
import { db } from '../database/db';
import type { Budget, Category, RecurringItem, Transaction } from '../types';
import { format } from 'date-fns';

const drawerWidth = 240;

function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await db.transactions.orderBy('date').reverse().limit(5).toArray();
      setTransactions(data);
    };
    void load();
  }, []);

  const totals = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const income = transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    return { expenses, income, balance: income - expenses };
  }, [transactions]);

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Paper sx={{ p: 4, borderRadius: 4, background: 'linear-gradient(135deg, rgba(52,211,153,0.2), rgba(96,165,250,0.16))', boxShadow: '0 20px 45px rgba(0,0,0,0.2)' }}>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>Good evening</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>Your money is organized and ready to review.</Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 3 }}>
            <Box sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: alpha('#10b981', 0.18) }}>
              <Typography variant="overline">Current balance</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>₹{totals.balance.toLocaleString()}</Typography>
            </Box>
            <Box sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: alpha('#3b82f6', 0.16) }}>
              <Typography variant="overline">Monthly income</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>₹{totals.income.toLocaleString()}</Typography>
            </Box>
            <Box sx={{ flex: 1, p: 3, borderRadius: 3, bgcolor: alpha('#ef4444', 0.14) }}>
              <Typography variant="overline">Monthly expense</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>₹{totals.expenses.toLocaleString()}</Typography>
            </Box>
          </Stack>
        </Paper>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
        <Paper sx={{ p: 3, borderRadius: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Recent transactions</Typography>
          <Stack spacing={2} sx={{ mt: 2 }}>
            {transactions.length === 0 ? (
              <Typography color="text.secondary">No transactions yet. Add one to get started.</Typography>
            ) : transactions.map((transaction) => (
              <Box key={transaction.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider', pb: 1.5 }}>
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>{transaction.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{transaction.category} • {format(new Date(transaction.date), 'MMM d, yyyy')}</Typography>
                </Box>
                <Chip label={`${transaction.type === 'expense' ? '-' : '+'} ₹${transaction.amount}`} color={transaction.type === 'expense' ? 'error' : 'success'} />
              </Box>
            ))}
          </Stack>
        </Paper>
      </motion.div>
    </Box>
  );
}

function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await db.transactions.orderBy('date').reverse().toArray();
      setTransactions(data);
    };
    void load();
  }, []);

  return (
    <Paper sx={{ p: 3, borderRadius: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Transactions</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {transactions.map((transaction) => (
          <Box key={transaction.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider', pb: 1.5 }}>
            <Box>
              <Typography sx={{ fontWeight: 600 }}>{transaction.title}</Typography>
              <Typography variant="body2" color="text.secondary">{transaction.category} • {transaction.paymentMethod}</Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography sx={{ fontWeight: 700 }} color={transaction.type === 'expense' ? 'error.main' : 'success.main'}>₹{transaction.amount.toLocaleString()}</Typography>
              <Typography variant="caption" color="text.secondary">{format(new Date(transaction.date), 'MMM d, yyyy')}</Typography>
            </Box>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    const load = async () => {
      const data = await db.categories.toArray();
      setCategories(data);
    };
    void load();
  }, []);

  return (
    <Paper sx={{ p: 3, borderRadius: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Categories</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {categories.map((category) => (
          <Box key={category.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider', pb: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: category.color }} />
              <Typography sx={{ fontWeight: 600 }}>{category.name}</Typography>
            </Box>
            <Chip label={category.type} color={category.type === 'expense' ? 'error' : 'success'} size="small" />
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  useEffect(() => {
    const load = async () => {
      const data = await db.budgets.toArray();
      setBudgets(data);
    };
    void load();
  }, []);

  return (
    <Paper sx={{ p: 3, borderRadius: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Budgets</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {budgets.map((budget) => (
          <Box key={budget.id} sx={{ p: 2, borderRadius: 3, bgcolor: alpha('#3b82f6', 0.12) }}>
            <Typography sx={{ fontWeight: 600 }}>{budget.category}</Typography>
            <Typography color="text.secondary">₹{budget.amount.toLocaleString()} for {budget.month}</Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

function RecurringPage() {
  const [recurring, setRecurring] = useState<RecurringItem[]>([]);
  useEffect(() => {
    const load = async () => {
      const data = await db.recurring.toArray();
      setRecurring(data);
    };
    void load();
  }, []);

  return (
    <Paper sx={{ p: 3, borderRadius: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Recurring payments</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {recurring.map((item) => (
          <Box key={item.id} sx={{ p: 2, borderRadius: 3, bgcolor: alpha('#8b5cf6', 0.12) }}>
            <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
            <Typography color="text.secondary">₹{item.amount.toLocaleString()} • {item.frequency} • next due {format(new Date(item.nextDue), 'MMM d')}</Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

function AddTransactionPanel() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [account, setAccount] = useState('Main');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [notes, setNotes] = useState('');

  const handleSave = async () => {
    await db.transactions.add({
      title,
      amount: Number(amount),
      category,
      date,
      paymentMethod,
      account,
      notes,
      type,
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setAmount('');
    setNotes('');
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 4, height: 'fit-content' }}>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>Add transaction</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} size="small" />
        <TextField label="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} size="small" />
        <TextField select label="Category" value={category} onChange={(e) => setCategory(e.target.value)} size="small">
          <MenuItem value="Food">Food</MenuItem>
          <MenuItem value="Salary">Salary</MenuItem>
          <MenuItem value="Rent">Rent</MenuItem>
          <MenuItem value="Shopping">Shopping</MenuItem>
          <MenuItem value="Bills">Bills</MenuItem>
        </TextField>
        <TextField type="date" label="Date" value={date} onChange={(e) => setDate(e.target.value)} size="small" />
        <TextField select label="Payment Method" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} size="small">
          <MenuItem value="Card">Card</MenuItem>
          <MenuItem value="Cash">Cash</MenuItem>
          <MenuItem value="UPI">UPI</MenuItem>
        </TextField>
        <TextField label="Account" value={account} onChange={(e) => setAccount(e.target.value)} size="small" />
        <TextField label="Notes" multiline minRows={3} value={notes} onChange={(e) => setNotes(e.target.value)} size="small" />
        <Stack direction="row" spacing={1}>
          <button type="button" onClick={() => setType('expense')} style={{ padding: '10px 14px', borderRadius: 999, border: 'none', background: type === 'expense' ? '#ef4444' : 'rgba(255,255,255,0.08)', color: 'white', cursor: 'pointer' }}>Expense</button>
          <button type="button" onClick={() => setType('income')} style={{ padding: '10px 14px', borderRadius: 999, border: 'none', background: type === 'income' ? '#10b981' : 'rgba(255,255,255,0.08)', color: 'white', cursor: 'pointer' }}>Income</button>
        </Stack>
        <button type="button" onClick={handleSave} style={{ padding: '12px 16px', borderRadius: 14, border: 'none', background: 'linear-gradient(135deg, #10b981, #3b82f6)', color: 'white', cursor: 'pointer', fontWeight: 700 }}>Save transaction</button>
      </Stack>
    </Paper>
  );
}

function SettingsPage() {
  const { themeMode, setThemeMode } = useAppStore();
  const [manualMode, setManualMode] = useState(themeMode !== 'system');

  return (
    <Paper sx={{ p: 3, borderRadius: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>Settings</Typography>
      <Stack spacing={2} sx={{ mt: 2 }}>
        <FormControlLabel control={<Switch checked={manualMode} onChange={() => { const next = !manualMode; setManualMode(next); setThemeMode(next ? 'dark' : 'system'); }} />} label="Use dark theme" />
        <Divider />
        <Typography color="text.secondary">Local-first, offline-ready, and synced to IndexedDB through Dexie.</Typography>
      </Stack>
    </Paper>
  );
}

function AppShell() {
  const { themeMode, setThemeMode, isDrawerOpen, setDrawerOpen } = useAppStore();
  const [mode, setMode] = useState<'light' | 'dark'>(themeMode === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    void seedData();
  }, []);

  useEffect(() => {
    if (themeMode === 'system') {
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setMode(dark ? 'dark' : 'light');
    } else {
      setMode(themeMode as 'light' | 'dark');
    }
  }, [themeMode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode, primary: { main: '#10b981' }, secondary: { main: '#3b82f6' }, background: { default: mode === 'dark' ? '#020617' : '#f8fafc', paper: mode === 'dark' ? '#0f172a' : '#ffffff' } },
        shape: { borderRadius: 16 },
        typography: { fontFamily: 'Inter, sans-serif', h1: { fontWeight: 700 }, h2: { fontWeight: 700 }, h3: { fontWeight: 700 }, h4: { fontWeight: 700 }, h5: { fontWeight: 700 }, h6: { fontWeight: 700 } },
        components: { MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } } },
      }),
    [mode]
  );

  const navItems = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
    { label: 'Transactions', path: '/transactions', icon: <ReceiptLongIcon /> },
    { label: 'Categories', path: '/categories', icon: <CategoryIcon /> },
    { label: 'Budgets', path: '/budgets', icon: <BudgetIcon /> },
    { label: 'Analytics', path: '/analytics', icon: <InsightsIcon /> },
    { label: 'Recurring', path: '/recurring', icon: <RepeatIcon /> },
    { label: 'Settings', path: '/settings', icon: <SettingsIcon /> },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
          <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(24px)', background: mode === 'dark' ? 'rgba(2,6,23,0.75)' : 'rgba(255,255,255,0.7)' }}>
            <Toolbar>
              <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(!isDrawerOpen)} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>Ledger</Typography>
              <IconButton onClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')} color="inherit">
                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Toolbar>
          </AppBar>
          <Drawer variant="persistent" open={isDrawerOpen} sx={{ width: drawerWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', borderRight: '1px solid', borderColor: 'divider', backgroundImage: 'none' } }}>
            <Toolbar />
            <Box sx={{ overflow: 'auto', p: 2 }}>
              <List>
                {navItems.map((item) => (
                  <ListItemButton key={item.label} component={NavLink} to={item.path} sx={{ borderRadius: 3, mb: 1, '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.12) } }}>
                    {item.icon}
                    <ListItemText primary={item.label} sx={{ ml: 1 }} />
                  </ListItemButton>
                ))}
              </List>
            </Box>
          </Drawer>
          <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, pt: 10 }}>
            <Container maxWidth="xl">
              <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { lg: '2fr 1fr' } }}>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/transactions" element={<TransactionsPage />} />
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/budgets" element={<BudgetsPage />} />
                  <Route path="/analytics" element={<Box sx={{ p: 3, borderRadius: 4, bgcolor: 'background.paper' }}>Analytics coming soon</Box>} />
                  <Route path="/recurring" element={<RecurringPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Routes>
                <AddTransactionPanel />
              </Box>
            </Container>
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default AppShell;
