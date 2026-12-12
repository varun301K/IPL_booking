
import { useState } from "react";
import Navbar from "./components/Navabar";
import Hero from "./components/Hero";
import MatchCard from "./components/Matchcard";

function App() {
    const matches = [
        { id: 1, teams: "CSK vs RCB", venue: "Chennai", date: "Sample Fixture", price: 800 },
        { id: 2, teams: "MI vs KKR", venue: "Mumbai", date: "Sample Fixture", price: 1800 },
        { id: 3, teams: "SRH vs RR", venue: "Hyderabad", date: "Sample Fixture", price: 800 },
        { id: 4, teams: "DC vs PBKS", venue: "Delhi", date: "Sample Fixture", price: 3500 }
    ];

    const [selectedMatch, setSelectedMatch] = useState("");
    const [stand, setStand] = useState("General");
    const [quantity, setQuantity] = useState(1);
    const [bookings, setBookings] = useState([]);
    const [message, setMessage] = useState("");

    const prices = {
        General: 800,
        Premium: 1800,
        VIP: 3500
    };

    const total = prices[stand] * quantity;

    function handleBooking(match) {
        setSelectedMatch(match.teams);
        setMessage("");

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const phone = formData.get("phone").trim();

        if (!selectedMatch) {
            setMessage("Please select a match first.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            setMessage("Please enter a valid 10-digit phone number.");
            return;
        }

        const newBooking = {
            id: Date.now(),
            name,
            email,
            phone,
            match: selectedMatch,
            stand,
            quantity,
            total
        };

        setBookings([...bookings, newBooking]);

        setMessage("Booking confirmed successfully!");

        form.reset();
        setStand("General");
        setQuantity(1);
    }

    return (
        <>
            <Navbar />
            <Hero />

            <section className="section" id="matches">
                <h1>Upcoming IPL Matches</h1>

                <div className="matches-grid">
                    {matches.map((match) => (
                        <MatchCard
                            key={match.id}
                            match={match}
                            onBook={handleBooking}
                        />
                    ))}
                </div>
            </section>

            <section className="section booking-section" id="booking">
                <h1>Book Your Ticket</h1>

                <form className="booking-form" onSubmit={handleSubmit}>

                    <label>Select Match</label>
                    <select
                        value={selectedMatch}
                        onChange={(e) => setSelectedMatch(e.target.value)}
                        required
                    >
                        <option value="">Choose a match</option>
                        {matches.map((match) => (
                            <option key={match.id} value={match.teams}>
                                {match.teams}
                            </option>
                        ))}
                    </select>

                    <label>Select Stand</label>
                    <select
                        value={stand}
                        onChange={(e) => setStand(e.target.value)}
                    >
                        <option value="General">General - ₹800</option>
                        <option value="Premium">Premium - ₹1800</option>
                        <option value="VIP">VIP - ₹3500</option>
                    </select>

                    <label>Number of Tickets</label>
                    <input
                        type="number"
                        min="1"
                        max="10"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
                        }
                    />

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        required
                    />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit phone number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                        required
                    />

                    <div className="price-summary">
                        <h3>Booking Summary</h3>
                        <p>Match: {selectedMatch || "Not selected"}</p>
                        <p>Stand: {stand}</p>
                        <p>Quantity: {quantity}</p>
                        <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
                    </div>

                    <button type="submit" className="confirm-btn">
                        Confirm Booking
                    </button>

                    {message && (
                        <p className="booking-message" role="status">
                            {message}
                        </p>
                    )}

                </form>
            </section>

            <section className="section" id="my-bookings">
                <h1>My Bookings</h1>

                {bookings.length === 0 ? (
                    <p>No bookings yet.</p>
                ) : (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Match</th>
                                    <th>Stand</th>
                                    <th>Tickets</th>
                                    <th>Total</th>
                                </tr>
                            </thead>

                            <tbody>
                                {bookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td>{booking.name}</td>
                                        <td>{booking.match}</td>
                                        <td>{booking.stand}</td>
                                        <td>{booking.quantity}</td>
                                        <td>₹{booking.total.toLocaleString("en-IN")}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <footer className="footer">
                <p>© 2026 IPL Ticket Booking Portal</p>
                <p>Academic React Project</p>
            </footer>
        </>
    );
}

export default App;
