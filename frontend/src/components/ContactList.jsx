const ContactList = ({ contacts, updateCallback, updateContact }) => {

      const onDelete = async (id) => {
            try{
                  const options = {
                        method: "DELETE"
                  } 
                  const response = await fetch(`http://127.0.0.1:5000/delete_contact/${id}`, options);
                  if (response.status === 200) {
                        updateCallback();
                  } else {
                        console.error("Failed to delete contact");
                  }
            } catch (error){
                  alert(error);
            }
      }

      return (
            <div className='w-full max-w-6xl mx-auto bg-white shadow-md rounded-lg overflow-hidden mt-8'>
                  <div className='bg-blue-600 text-white px-6 py-4'>
                        <h2 className='text-2xl font-semibold'>Liste des Contacts</h2>
                  </div>
                  
                  <div className='overflow-x-auto'>
                        <table className='min-w-full table-auto text-left'>
                              <thead className='bg-gray-100 text-gray-700'>
                                    <tr>
                                          <th className='px-6 py-3 text-sm font-medium'>Prénom</th>
                                          <th className='px-6 py-3 text-sm font-medium'>Nom</th>
                                          <th className='px-6 py-3 text-sm font-medium'>Email</th>
                                          <th className='px-6 py-3 text-sm font-medium'>Actions</th>
                                    </tr>
                              </thead>

                              <tbody className='divide-y divide-gray-200'>
                                    {contacts.map((contact) => (
                                          <tr key={contact.id} className='hover:bg-gray-50'>
                                                <td className='px-6 py-4 text-sm'>{contact.firstName}</td>
                                                <td className='px-6 py-4 text-sm'>{contact.lastName}</td>
                                                <td className='px-6 py-4 text-sm'>{contact.email}</td>
                                                <td className='px-6 py-4 text-sm space-x-2'>
                                                      <button
                                                            onClick={() => updateContact(contact)}
                                                            className='bg-green-500 hover:bg-green-600 cursor-pointer text-white px-3 py-1 rounded shadow-sm transition'
                                                      >
                                                            Modifier
                                                      </button>
                                                      <button
                                                            onClick={() => onDelete(contact.id)}
                                                            className='bg-red-500 cursor-pointer hover:bg-red-600 text-white px-3 py-1 rounded shadow-sm transition'
                                                      >
                                                            Supprimer
                                                      </button>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>
            </div>
      )
}

export default ContactList;
