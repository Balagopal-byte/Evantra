import { create } from 'zustand';

const SAMPLE_EVENTS = [
  {
    id: '1',
    title: 'TechFest 2026',
    description: 'Annual technical festival featuring coding competitions, hackathons, and tech talks by industry leaders. Join us for 3 days of innovation!',
    date: '2026-04-15',
    time: '09:00 AM',
    venue: 'Main Auditorium, Block A',
    category: 'Technical',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    organizer: 'CSE Department',
    maxAttendees: 500,
    registeredCount: 342,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Cultural Night',
    description: 'An evening of music, dance, and drama performances by students. Experience the diverse cultural talents of our college.',
    date: '2026-04-20',
    time: '06:00 PM',
    venue: 'Open Air Theatre',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
    organizer: 'Cultural Committee',
    maxAttendees: 1000,
    registeredCount: 756,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'AI/ML Workshop',
    description: 'Hands-on workshop on building machine learning models using Python and TensorFlow. No prior experience required!',
    date: '2026-04-22',
    time: '10:00 AM',
    venue: 'Lab 301, Block C',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    organizer: 'AI Club',
    maxAttendees: 60,
    registeredCount: 45,
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Sports Day',
    description: 'Inter-department sports competition including cricket, football, basketball, and athletics. Show your sportsmanship!',
    date: '2026-04-25',
    time: '07:00 AM',
    venue: 'University Ground',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1461896836934-bd45ba47b037?w=800',
    organizer: 'Sports Committee',
    maxAttendees: 2000,
    registeredCount: 1200,
    isFeatured: true,
  },
  {
    id: '5',
    title: 'Startup Pitch Day',
    description: 'Present your startup ideas to a panel of investors and mentors. Win funding and mentorship for your venture!',
    date: '2026-05-01',
    time: '02:00 PM',
    venue: 'Seminar Hall, Block B',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800',
    organizer: 'E-Cell',
    maxAttendees: 200,
    registeredCount: 89,
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Photography Exhibition',
    description: 'Showcase of the best photographs captured by our talented students. Themes include nature, street, and abstract photography.',
    date: '2026-05-05',
    time: '11:00 AM',
    venue: 'Art Gallery, Block D',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800',
    organizer: 'Photography Club',
    maxAttendees: 150,
    registeredCount: 67,
    isFeatured: false,
  },
];

const useStore = create((set, get) => ({
  // Auth
  user: null,
  isAdmin: false,
  isLoggedIn: false,

  login: (email, password, role) => {
    const user = {
      id: Date.now().toString(),
      name: role === 'admin' ? 'Prof. Sharma' : 'Bala Ganesh',
      email,
      role,
      avatar: role === 'admin' ? '👨‍🏫' : '🎓',
      department: role === 'admin' ? 'Computer Science' : 'CSE - 3rd Year',
    };
    set({ user, isAdmin: role === 'admin', isLoggedIn: true });
  },

  logout: () => set({ user: null, isAdmin: false, isLoggedIn: false }),

  // Events
  events: SAMPLE_EVENTS,

  addEvent: (event) => set((state) => ({
    events: [{ ...event, id: Date.now().toString(), registeredCount: 0 }, ...state.events],
  })),

  deleteEvent: (eventId) => set((state) => ({
    events: state.events.filter((e) => e.id !== eventId),
  })),

  updateEvent: (eventId, updates) => set((state) => ({
    events: state.events.map((e) => (e.id === eventId ? { ...e, ...updates } : e)),
  })),

  // Registrations
  registrations: [],

  registerForEvent: (eventId) => {
    const { registrations, events } = get();
    if (registrations.includes(eventId)) return;
    set({
      registrations: [...registrations, eventId],
      events: events.map((e) =>
        e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e
      ),
    });
  },

  unregisterFromEvent: (eventId) => {
    const { registrations, events } = get();
    set({
      registrations: registrations.filter((id) => id !== eventId),
      events: events.map((e) =>
        e.id === eventId ? { ...e, registeredCount: Math.max(0, e.registeredCount - 1) } : e
      ),
    });
  },

  isRegistered: (eventId) => get().registrations.includes(eventId),

  // Search & Filter
  searchQuery: '',
  selectedCategory: 'All',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),

  getFilteredEvents: () => {
    const { events, searchQuery, selectedCategory } = get();
    return events.filter((event) => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  },
}));

export default useStore;
