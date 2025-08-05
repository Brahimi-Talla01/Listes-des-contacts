import { useState } from 'react'

const ContactForm = ({ existingContact = {}, updateCallback }) => {

      const [firstName, setFisrtName] = useState(existingContact.firstName || "");
      const [lastName, setLastName] = useState(existingContact.lastName || "");
      const [email, setEmail] = useState(existingContact.email || "");

      const updating = Object.entries(existingContact).length !== 0;

      const onSubmit = async (e) => {
            e.preventDefault();

            const data = {
                  firstName,
                  lastName, 
                  email,
            }

            const url = updating ? `http://127.0.0.1:5000/update_contact/${existingContact.id}` : "http://127.0.0.1:5000/create_contact";

            const options = {
                  method: updating ? "PATCH" : "POST",
                  headers: {
                        "Content-Type": "application/json"
                  },
                  body: JSON.stringify(data)
            }

            const response = await fetch(url, options);
            if (response.status !== 201 && response.status !== 200) {
                  const data = await response.json();
                  console.log(data.message);

            }else{
                  updateCallback();
            }
      }

      return (
            <form onSubmit={onSubmit} className="w-full bg-gray-800 p-6 rounded-xl shadow-lg space-y-6 mt-6">
                  <h2 className="text-2xl text-white font-semibold border-b border-gray-600 pb-2">Formulaire de Contact</h2>

                  {/* Champ Prénom */}
                  <div className="flex items-start flex-col gap-1">
                        <label htmlFor="firstName" className="text-gray-300 font-medium">First Name:</label>
                        <input
                              className="bg-gray-200 border w-full border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-4 py-2 text-gray-900"
                              type="text"
                              id="firstName"
                              value={firstName}
                              onChange={(e) => setFisrtName(e.target.value)}
                              required
                        />
                  </div>

                  {/* Champ Nom */}
                  <div className="flex items-start flex-col gap-1">
                        <label htmlFor="lastName" className="text-gray-300 font-medium">Last Name:</label>
                        <input
                              className="bg-gray-200 border w-full border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-4 py-2 text-gray-900"
                              type="text"
                              id="lastName"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              required
                        />
                  </div>

                  {/* Champ Email */}
                  <div className="flex items-start flex-col gap-1">
                        <label htmlFor="email" className="text-gray-300 font-medium">Email:</label>
                        <input
                              className="bg-gray-200 border w-full border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-4 py-2 text-gray-900"
                              type="email"
                              id="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                        />
                  </div>

                  {/* Bouton */}
                  <div className="pt-4">
                        <button
                              type="submit"
                              className="w-full bg-blue-600 cursor-pointer hover:bg-blue-700 transition duration-300 text-white text-lg font-semibold py-3 rounded shadow"
                        >
                              {updating ? "Update Contact" : "Create Contact"}
                        </button>
                  </div>
            </form>
      )
}

export default ContactForm;
