import { useState } from 'react'
import {
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Box,
  Paper,
  Container,
  Typography,
  Chip,
  Card,
  CardContent,
  CardActions,
  Stack,
  Grid,
  alpha,
} from '@mui/material'
import { Add, Close, Delete } from '@mui/icons-material'

type Ticket = {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
}

type Column = 'pending' | 'working' | 'done'

function App() {
  const [tickets, setTickets] = useState<Record<Column, Ticket[]>>({
    pending: [
      { id: '1', title: 'Design Homepage', description: 'Create wireframes and mockups', priority: 'high' },
      { id: '2', title: 'Setup Database', description: 'Configure PostgreSQL database', priority: 'medium' },
      { id: '3', title: 'API Documentation', description: 'Write API endpoint documentation', priority: 'low' },
    ],
    working: [
      { id: '4', title: 'User Authentication', description: 'Implement login and signup', priority: 'high' },
    ],
    done: [
      { id: '5', title: 'Project Setup', description: 'Initialize React project', priority: 'medium' },
    ],
  })

  const [draggedTicket, setDraggedTicket] = useState<{ ticket: Ticket; from: Column } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<Column | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [newTicket, setNewTicket] = useState({ title: '', description: '', priority: 'medium' as const })

  const handleDragStart = (ticket: Ticket, column: Column) => {
    setDraggedTicket({ ticket, from: column })
  }

  const handleDragOver = (e: React.DragEvent, column: Column) => {
    e.preventDefault()
    setDragOverColumn(column)
  }

  const handleDragLeave = () => {
    setDragOverColumn(null)
  }

  const handleDrop = (targetColumn: Column) => {
    if (!draggedTicket) return

    const { ticket, from } = draggedTicket

    if (from === targetColumn) {
      setDraggedTicket(null)
      setDragOverColumn(null)
      return
    }

    setTickets((prev) => ({
      ...prev,
      [from]: prev[from].filter((t) => t.id !== ticket.id),
      [targetColumn]: [...prev[targetColumn], ticket],
    }))

    setDraggedTicket(null)
    setDragOverColumn(null)
  }

  const handleDeleteTicket = (ticketId: string, column: Column) => {
    setTickets((prev) => ({
      ...prev,
      [column]: prev[column].filter((t) => t.id !== ticketId),
    }))
  }

  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTicket.title.trim()) return

    const ticket: Ticket = {
      id: Date.now().toString(),
      title: newTicket.title,
      description: newTicket.description,
      priority: newTicket.priority,
    }

    setTickets((prev) => ({
      ...prev,
      pending: [...prev.pending, ticket],
    }))

    setNewTicket({ title: '', description: '', priority: 'medium' })
    setShowForm(false)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'default'
    }
  }

  const getColumnGradient = (column: Column) => {
    switch (column) {
      case 'pending':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      case 'working':
        return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      case 'done':
        return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Board Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h1" component="h1" sx={{ color: '#333' }}>
            Kanban Board
          </Typography>
          <Button
            variant="contained"
            startIcon={showForm ? <Close /> : <Add />}
            onClick={() => setShowForm(!showForm)}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              px: 3,
              py: 1.5,
              fontSize: '1rem',
              borderRadius: 2,
              boxShadow: 2,
              '&:hover': {
                background: 'linear-gradient(135deg, #5568d3 0%, #653a8b 100%)',
                transform: 'translateY(-2px)',
                boxShadow: 3,
              },
              transition: 'all 0.3s',
            }}
          >
            {showForm ? 'Cancel' : 'Add Ticket'}
          </Button>
        </Box>

        {/* Ticket Form */}
        {showForm && (
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              borderRadius: 3,
              animation: 'slideDown 0.3s ease',
              '@keyframes slideDown': {
                from: {
                  opacity: 0,
                  transform: 'translateY(-20px)',
                },
                to: {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            <Box component="form" onSubmit={handleAddTicket}>
              <Stack spacing={2}>
                <TextField
                  label="Ticket Title"
                  variant="outlined"
                  fullWidth
                  required
                  value={newTicket.title}
                  onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                />
                <TextField
                  label="Description"
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={3}
                  value={newTicket.description}
                  onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                />
                <Stack direction="row" spacing={2} alignItems="center">
                  <FormControl fullWidth>
                    <InputLabel>Priority</InputLabel>
                    <Select
                      value={newTicket.priority}
                      label="Priority"
                      onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as 'low' | 'medium' | 'high' })}
                    >
                      <MenuItem value="low">Low Priority</MenuItem>
                      <MenuItem value="medium">Medium Priority</MenuItem>
                      <MenuItem value="high">High Priority</MenuItem>
                    </Select>
                  </FormControl>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5568d3 0%, #653a8b 100%)',
                      },
                    }}
                  >
                    Create Ticket
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Paper>
        )}

        {/* Kanban Columns */}
        <Grid container spacing={2} sx={{ minHeight: '70vh' }}>
          {(['pending', 'working', 'done'] as Column[]).map((column) => (
            <Grid item xs={12} md={4} key={column}>
              <Paper
                elevation={4}
                onDragOver={(e) => handleDragOver(e, column)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop(column)}
                sx={{
                  background: getColumnGradient(column),
                  borderRadius: 3,
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s',
                  border: dragOverColumn === column ? '3px dashed rgba(255, 255, 255, 0.5)' : 'none',
                  transform: dragOverColumn === column ? 'scale(1.02)' : 'none',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 6,
                  },
                }}
              >
                {/* Column Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography 
                    variant="h2" 
                    component="h2" 
                    sx={{ 
                      color: 'white',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      m: 0,
                    }}
                  >
                    {column.charAt(0).toUpperCase() + column.slice(1)}
                  </Typography>
                  <Chip
                    label={tickets[column].length}
                    sx={{
                      bgcolor: alpha('#ffffff', 0.3),
                      color: 'white',
                      fontWeight: 600,
                      backdropFilter: 'blur(10px)',
                    }}
                  />
                </Stack>

                {/* Tickets */}
                <Stack spacing={2} sx={{ flexGrow: 1, minHeight: '100px' }}>
                  {tickets[column].length === 0 ? (
                    <Box
                      sx={{
                        color: alpha('#ffffff', 0.6),
                        textAlign: 'center',
                        py: 4,
                        fontStyle: 'italic',
                      }}
                    >
                      No tickets yet
                    </Box>
                  ) : (
                    tickets[column].map((ticket) => (
                      <Card
                        key={ticket.id}
                        draggable
                        onDragStart={() => handleDragStart(ticket, column)}
                        sx={{
                          cursor: 'grab',
                          borderLeft: 4,
                          borderLeftColor: `${getPriorityColor(ticket.priority)}.main`,
                          transition: 'all 0.2s',
                          animation: 'fadeIn 0.3s ease',
                          '@keyframes fadeIn': {
                            from: {
                              opacity: 0,
                              transform: 'translateY(-10px)',
                            },
                            to: {
                              opacity: 1,
                              transform: 'translateY(0)',
                            },
                          },
                          '&:hover': {
                            transform: 'translateX(4px)',
                            boxShadow: 4,
                          },
                          '&:active': {
                            cursor: 'grabbing',
                            opacity: 0.5,
                            transform: 'rotate(2deg)',
                          },
                        }}
                      >
                        <CardContent>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Chip
                              label={ticket.priority}
                              size="small"
                              color={getPriorityColor(ticket.priority) as any}
                              sx={{
                                fontWeight: 600,
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                                fontSize: '0.75rem',
                              }}
                            />
                            <IconButton
                              size="small"
                              onClick={() => handleDeleteTicket(ticket.id, column)}
                              title="Delete ticket"
                              sx={{
                                color: 'grey.400',
                                '&:hover': {
                                  bgcolor: alpha('#dc2626', 0.1),
                                  color: 'error.main',
                                },
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Stack>
                          <Typography variant="h3" component="h3" sx={{ mb: 1, color: '#333' }}>
                            {ticket.title}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.4 }}>
                            {ticket.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Container>
  )
}

export default App
