
function MatchCard({ match, onBook }) {
    return (
        <div className="match-card">
            <h2>{match.teams}</h2>
            <p>Venue: {match.venue}</p>
            <p>Date: {match.date}</p>
            <p>Ticket Price: ₹{match.price}</p>

            <button onClick={() => onBook(match)}>
                Book Tickets
            </button>
        </div>
    );
}

export default MatchCard;
