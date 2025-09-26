import React, { useState, useEffect } from "react";

export default function WestgateBookingApp() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookings, setBookings] = useState([]);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("wg_bookings_v1");
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("wg_bookings_v1", JSON.stringify(bookings));
  }, [bookings]);

  function submitBooking(e) {
    e.preventDefault();
    if (!checkIn || !checkOut || !name || !email) {
      setSuccess("Please complete required fields.");
      return;
    }
    const booking = {
      id: Date.now(),
      checkIn,
      checkOut,
      name,
      email,
      phone,
      notes,
      createdAt: new Date().toISOString(),
      status: "pending",
    };
    setBookings([booking, ...bookings]);
    setSuccess("Booking saved locally. You can view it in Bookings.");

    // Reset form
    setCheckIn("");
    setCheckOut("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
  }

  function markPaid(id) {
    setBookings((bks) => bks.map(b => b.id === id ? {...b, status: 'paid'} : b));
  }

  function deleteBooking(id) {
    setBookings((bks) => bks.filter(b => b.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <header className="p-6 bg-gradient-to-r from-yellow-400 to-red-500 text-white">
          <h1 className="text-2xl font-bold">Westgate Las Vegas Suite — Book Direct</h1>
          <p className="text-sm mt-1">Family-run timeshare bookings. Select dates below and submit — payment options described in the README.</p>
        </header>

        <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <img src="https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/accommodations/studio-suite/" alt="Suite 1" className="w-full rounded-lg h-48 object-cover" />
              <img src="https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/accommodations/one-bedroom-villa/" alt="Suite 2" className="w-full rounded-lg h-48 object-cover" />
            </div>

            <article className="mt-6 prose">
              <h2>About the Suite</h2>
              <p>Comfortable Westgate suites with king-size bed, living area, mini-bar and views of the Strip. Pricing and availability fields on the booking form are left editable so you can input current rates and dates.</p>
              <h3>How bookings work</h3>
              <ol>
                <li>Guest selects check-in and check-out dates and fills contact info.</li>
                <li>Booking is stored locally (for now) and also displayed in the admin Bookings panel.</li>
                <li>To accept payments, follow the README to connect Stripe or set up a direct bank transfer link.</li>
              </ol>
            </article>
          </section>

          <aside className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold">Book This Suite</h3>
            <form onSubmit={submitBooking} className="mt-3 space-y-3">
              <div>
                <label className="block text-sm">Check-in *</label>
                <input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)} className="w-full p-2 rounded border" />
              </div>
              <div>
                <label className="block text-sm">Check-out *</label>
                <input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)} className="w-full p-2 rounded border" />
              </div>
              <div>
                <label className="block text-sm">Name *</label>
                <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 rounded border" />
              </div>
              <div>
                <label className="block text-sm">Email *</label>
                <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 rounded border" />
              </div>
              <div>
                <label className="block text-sm">Phone</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} className="w-full p-2 rounded border" />
              </div>
              <div>
                <label className="block text-sm">Notes</label>
                <textarea value={notes} onChange={e=>setNotes(e.target.value)} className="w-full p-2 rounded border" rows={3} />
              </div>

              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit Booking</button>
                <a href="mailto:owner@example.com?subject=Booking request" className="text-sm underline">Or email owner</a>
              </div>
              {success && <p className="text-sm text-green-700">{success}</p>}
            </form>

            <hr className="my-4" />
            <h4 className="font-medium">Quick admin</h4>
            <p className="text-sm">Bookings below are stored in your browser. Replace this with a proper backend (instructions included).</p>
          </aside>

          <section className="md:col-span-3 mt-6">
            <h3 className="font-semibold">Bookings</h3>
            <div className="mt-3 space-y-3">
              {bookings.length === 0 && <p className="text-sm text-gray-500">No bookings yet.</p>}
              {bookings.map(b => (
                <div key={b.id} className="p-3 bg-white rounded shadow-sm flex justify-between items-start">
                  <div>
                    <div className="text-sm font-semibold">{b.name} — {b.checkIn} → {b.checkOut}</div>
                    <div className="text-xs text-gray-500">{b.email} • {b.phone}</div>
                    <div className="text-xs mt-2">{b.notes}</div>
                    <div className="text-xs mt-1">Status: <span className="font-medium">{b.status}</span></div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={()=>markPaid(b.id)} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Mark paid</button>
                    <button onClick={()=>deleteBooking(b.id)} className="px-3 py-1 bg-red-400 text-white rounded text-sm">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="p-4 text-center text-xs text-gray-500">Built for a family-run Westgate timeshare — replace owner@example.com with the owner email and connect Stripe following README.</footer>
      </div>
    </div>
  );
}
