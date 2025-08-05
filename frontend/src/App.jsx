import { useEffect, useState } from 'react'
import './App.css'
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';

function App() {

  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setisModalOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState({});

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const response = await fetch("http://127.0.0.1:5000/contacts")
    const data = await response.json()
    setContacts(data.contacts)
    console.log(data.contacts);
  }

  const toggleModal = () => {
    setisModalOpen(!isModalOpen);
    if ( !isModalOpen) setCurrentContact({});
  }

  const openEditModal = (contact) => {
    if (isModalOpen) return;
    setCurrentContact(contact);
    setisModalOpen(true);
  }

  const onUpdate = () => {
    setisModalOpen(false);
    fetchContacts();
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 flex flex-col items-center">
      {/* Liste des contacts */}
      <div className="w-full max-w-4xl">
        <ContactList contacts={contacts} updateContact={openEditModal} updateCallback={onUpdate} />
      </div>

      {/* Bouton pour créer un nouveau contact */}
      <button
        onClick={toggleModal}
        className="mt-6 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white text-lg font-medium py-3 px-6 rounded-lg shadow transition duration-300"
      >
        + Ajouter un contact
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 bg-opacity-50 flex items-center justify-center">
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-lg p-6">
            {/* Bouton de fermeture */}
            <button
              onClick={toggleModal}
              className="absolute top-2 right-4 cursor-pointer text-gray-500 hover:text-red-600 text-3xl"
            >
              &times;
            </button>

            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              {!currentContact ? 'Modifier le contact' : 'Créer un nouveau contact'}
            </h2>

            <ContactForm existingContact={currentContact} updateCallback={onUpdate} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App;
