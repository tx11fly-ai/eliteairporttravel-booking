"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const airports = [
    "London Heathrow Airport (LHR)", "London Gatwick Airport (LGW)",
    "London Stansted Airport (STN)", "London Luton Airport (LTN)",
    "London City Airport (LCY)", "Birmingham Airport (BHX)",
    "Manchester Airport (MAN)", "Liverpool John Lennon Airport (LPL)",
    "Newcastle International Airport (NCL)", "East Midlands Airport (EMA)",
    "Bristol Airport (BRS)", "Leeds Bradford Airport (LBA)",
    "Southampton Airport & Port (SOU)", "Doncaster Sheffield Airport",
    "Teesside International Airport (MME)", "Humberside Airport (HUY)"
  ];

  const priceTable = {
    car: {
      "London Heathrow Airport (LHR)": 275, "London Gatwick Airport (LGW)": 325,
      "London Stansted Airport (STN)": 225, "London Luton Airport (LTN)": 225,
      "London City Airport (LCY)": 266, "Birmingham Airport (BHX)": 175,
      "Manchester Airport (MAN)": 160, "Liverpool John Lennon Airport (LPL)": 175,
      "Newcastle International Airport (NCL)": 175, "East Midlands Airport (EMA)": 160,
      "Bristol Airport (BRS)": 300, "Leeds Bradford Airport (LBA)": 110,
      "Southampton Airport & Port (SOU)": 325, "Doncaster Sheffield Airport": 65,
      "Teesside International Airport (MME)": 155, "Humberside Airport (HUY)": 50
    },
    minibus: {
      "London Heathrow Airport (LHR)": 420, "London Gatwick Airport (LGW)": 475,
      "London Stansted Airport (STN)": 350, "London Luton Airport (LTN)": 350,
      "London City Airport (LCY)": 414, "Birmingham Airport (BHX)": 250,
      "Manchester Airport (MAN)": 220, "Liverpool John Lennon Airport (LPL)": 250,
      "Newcastle International Airport (NCL)": 250, "East Midlands Airport (EMA)": 220,
      "Bristol Airport (BRS)": 450, "Leeds Bradford Airport (LBA)": 160,
      "Southampton Airport & Port (SOU)": 475, "Doncaster Sheffield Airport": 120,
      "Teesside International Airport (MME)": 240, "Humberside Airport (HUY)": 75
    }
  };

  const [serviceType, setServiceType] = useState("car");
  const [passengers, setPassengers] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");

  const [outAirport, setOutAirport] = useState(airports[0]);
  const [outDate, setOutDate] = useState("");
  const [outTime, setOutTime] = useState("");
  const [outFlight, setOutFlight] = useState("");

  const [returnRequired, setReturnRequired] = useState(false);
  const [retAirport, setRetAirport] = useState(airports[0]);
  const [retDate, setRetDate] = useState("");
  const [retTime, setRetTime] = useState("");
  const [retFlight, setRetFlight] = useState("");

  const [notes, setNotes] = useState("");
  const [extraPickups, setExtraPickups] = useState([{ id: 1, address: "" }]);

  const [submitted, setSubmitted] = useState(false);

  const addExtraPickup = () =>
    setExtraPickups(prev => [...prev, { id: Date.now(), address: "" }]);

  const removeExtraPickup = id =>
    setExtraPickups(prev => prev.filter(p => p.id !== id));

  const updateExtraPickup = (id, value) =>
    setExtraPickups(prev =>
      prev.map(p => (p.id === id ? { ...p, address: value } : p))
    );

  const calculatePrice = () => {
    const base = priceTable[serviceType][outAirport] ?? 0;
    const ret = returnRequired ? (priceTable[serviceType][retAirport] ?? 0) : 0;
    return base + ret;
  };

  const submitForm = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Confirmation screen
  if (submitted) {
    return (
      <main className="card-frosted fade-in">
        <div className="form-panel" style={{ maxWidth: 600, margin: "auto" }}>
          <h1 className="title-main">Elite Airport Travel</h1>
          <p>
            Thank you <strong>{name}</strong>, your booking has been received.
          </p>
          <p>We will contact you shortly on {phone}.</p>
          <p style={{ marginTop: 16, fontWeight: 700 }}>
            Estimated total: £{calculatePrice()}
          </p>
          <p style={{ marginTop: 24, fontSize: "0.85rem", color: "#444" }}>
            If your journey is within 72 hours, please call <strong>07572 918918</strong>.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="card-frosted fade-in">
      <div className="form-panel">
        <h1 className="title-main">Elite Airport Travel</h1>

        <form onSubmit={submitForm}>
          {/* CONTACT DETAILS */}
          <div className="section-title">CONTACT DETAILS</div>

          <div className="grid-2">
            <div>
              <label>Full Name</label>
              <input
                className="input"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Mobile Number</label>
              <input
                className="input"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label>Passengers</label>
              <input
                className="input"
                type="number"
                min="1"
                max={serviceType === "car" ? 4 : 8}
                value={passengers}
                onChange={e => setPassengers(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Vehicle Type</label>
              <select
                className="select"
                value={serviceType}
                onChange={e => setServiceType(e.target.value)}
              >
                <option value="car">Car (up to 4 passengers)</option>
                <option value="minibus">Minibus (up to 8 passengers)</option>
              </select>
            </div>
          </div>

          {/* OUTBOUND JOURNEY */}
          <div className="section-title">OUTBOUND JOURNEY</div>

          <div>
            <label>Pickup Address</label>
            <input
              className="input"
              placeholder="House, hotel or business address"
              value={pickupAddress}
              onChange={e => setPickupAddress(e.target.value)}
              required
            />
          </div>

          <div className="grid-2">
            <div>
              <label>Airport</label>
              <select
                className="select"
                value={outAirport}
                onChange={e => setOutAirport(e.target.value)}
              >
                {airports.map(a => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Date</label>
              <input
                className="input"
                type="date"
                value={outDate}
                onChange={e => setOutDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label>Time</label>
              <input
                className="input"
                type="time"
                value={outTime}
                onChange={e => setOutTime(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Flight Number (optional)</label>
              <input
                className="input"
                value={outFlight}
                onChange={e => setOutFlight(e.target.value)}
              />
            </div>
          </div>

          {/* EXTRA PICKUPS */}
          <div className="section-title">EXTRA PICKUPS</div>

          {extraPickups.map((p, i) => (
            <div className="grid-2" key={p.id}>
              <div>
                <label>Extra Pickup {i + 1}</label>
                <input
                  className="input"
                  placeholder="Address"
                  value={p.address}
                  onChange={e => updateExtraPickup(p.id, e.target.value)}
                />
              </div>

              {i > 0 && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => removeExtraPickup(p.id)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="btn-secondary"
            onClick={addExtraPickup}
          >
            Add another pickup
          </button>

          {/* RETURN JOURNEY */}
          <div className="section-title">RETURN JOURNEY</div>

          <label>
            <input
              type="checkbox"
              checked={returnRequired}
              onChange={() => setReturnRequired(!returnRequired)}
            />
            Add return journey?
          </label>

          {returnRequired && (
            <>
              <div className="grid-2">
                <div>
                  <label>Return Airport</label>
                  <select
                    className="select"
                    value={retAirport}
                    onChange={e => setRetAirport(e.target.value)}
                  >
                    {airports.map(a => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Date (land UK)</label>
                  <input
                    className="input"
                    type="date"
                    value={retDate}
                    onChange={e => setRetDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div>
                  <label>Time (land UK)</label>
                  <input
                    className="input"
                    type="time"
                    value={retTime}
                    onChange={e => setRetTime(e.target.value)}
                  />
                </div>

                <div>
                  <label>Return Flight Number (optional)</label>
                  <input
                    className="input"
                    value={retFlight}
                    onChange={e => setRetFlight(e.target.value)}
                  />
                </div>
              </div>

              <p style={{ fontSize: "0.8rem", color: "#666" }}>
                Please enter the date/time you land back in the UK.
              </p>
            </>
          )}

          {/* NOTES */}
          <div className="section-title">NOTES</div>

          <textarea
            className="textarea"
            placeholder="Add any special instructions"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />

          {/* SUMMARY */}
          <div className="summary-bar">
            <div>
              <div style={{ fontSize: "0.9rem", color: "#555" }}>
                Estimated total
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                £{calculatePrice()}
              </div>
            </div>

            <button className="btn-primary" type="submit">
              Confirm booking
            </button>
          </div>

          <p className="footer-note">
            Any bookings made with less than 72 hours’ notice, please call{" "}
            <strong>07572 918918</strong>.
          </p>
        </form>
      </div>
    </main>
  );
}
