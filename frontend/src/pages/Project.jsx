import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';

const Project = () => {
  const { id } = useParams();

  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Low',
  });

  // Fetch tickets
  const fetchTickets = async () => {
    try {
      const res = await API.get(`/tickets/${id}`);
      setTickets(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [id]);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create ticket
  const createTicket = async (e) => {
    e.preventDefault();

    try {
      await API.post('/tickets', {
        ...form,
        project_id: id,
        assignee_id: 1,
      });

      setForm({ title: '', description: '', priority: 'Low' });
      fetchTickets();
    } catch (error) {
      console.error(error);
    }
  };

  // Update status
  const updateStatus = async (ticketId, newStatus) => {
    try {
      await API.put(`/tickets/${ticketId}/status`, {
        status: newStatus,
      });

      fetchTickets();
    } catch (error) {
      console.error(error);
    }
  };

  // Group tickets
  const grouped = {
    'To Do': [],
    'In Progress': [],
    'Done': [],
  };

  tickets.forEach((ticket) => {
    if (grouped[ticket.status]) {
      grouped[ticket.status].push(ticket);
    }
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Kanban Board
      </h1>

      {/* Create Ticket */}
      <form
        onSubmit={createTicket}
        className="mb-6 flex flex-wrap gap-3 justify-center"
      >
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded w-40"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 rounded w-52"
        />

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          + Add
        </button>
      </form>

      {/* Kanban Board */}
      <div className="grid grid-cols-3 gap-6">

        {Object.keys(grouped).map((status) => (
          <div key={status} className="bg-white p-4 rounded-lg shadow">

            <h2 className="font-bold text-lg mb-4 text-center">
              {status}
            </h2>

            {grouped[status].map((ticket) => (
              <div
                key={ticket.id}
                className="bg-gray-100 p-3 mb-3 rounded shadow-sm"
              >
                <p className="font-semibold">{ticket.title}</p>
                <p className="text-sm text-gray-600">
                  {ticket.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 justify-center">

                  {ticket.status !== 'To Do' && (
                    <button
                      className="text-xs bg-gray-300 px-2 py-1 rounded"
                      onClick={() => updateStatus(ticket.id, 'To Do')}
                    >
                      To Do
                    </button>
                  )}

                  {ticket.status !== 'In Progress' && (
                    <button
                      className="text-xs bg-blue-300 px-2 py-1 rounded"
                      onClick={() =>
                        updateStatus(ticket.id, 'In Progress')
                      }
                    >
                      In Progress
                    </button>
                  )}

                  {ticket.status !== 'Done' && (
                    <button
                      className="text-xs bg-green-300 px-2 py-1 rounded"
                      onClick={() => updateStatus(ticket.id, 'Done')}
                    >
                      Done
                    </button>
                  )}

                </div>
              </div>
            ))}

            {grouped[status].length === 0 && (
              <p className="text-sm text-gray-400 text-center">
                No tickets
              </p>
            )}

          </div>
        ))}

      </div>
    </div>
  );
};

export default Project;