import { useMemo, useState } from 'react';
import './App.css';

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

const dayIndexMap = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6
};

const clientHouseMap = {
  AHRC_NYC: [
    '400 Ocean Pkwy',
    'Gruenstein',
    'New Gotham',
    'Harbor',
    'Munson IRA',
    '34th st',
    'Silvercrest Center',
    'Laguna Lane IRA',
    'Lander IRA',
    '31st Drive',
    'The Grand Rehabilitation and Nursing',
    'Chicquor IRA',
    '204th St IRA',
    '95th St',
    'Rubin residence',
    'Barnabas Hospital',
    'Fresh Meadow Lane',
    'Fairfield',
    'Bober IRA',
    'Agovino ICF',
    'Jacobi Hospital',
    'Isaacson',
    'Wilson IRA',
    '169th IRA',
    'Crisis',
    'Vanderbilt Rehabilitation and Care Center',
    'Carubia IRA',
    'Glen oaks IRA',
    'Midwood',
    'Vyse',
    'Netherland IRA',
    'College Point IRA',
    'Fineson IRA',
    'Gus Jacobs IRA',
    '159th IRA',
    '10th St IRA',
    '163rd St',
    '186th St',
    '194th St IRA',
    '213th Bayside IRA',
    '58th IRA',
    '79th IRA',
    'Armstrong IRA',
    'Bellrose IRA',
    'Bloomberg',
    'Cunningham',
    'Dickson Goodman',
    'Greenberg IRA',
    'Hirsch IRA',
    'Hunter IRA',
    'Kraus',
    'Malozemoff',
    'Manhattan',
    'Mayflower IRA',
    'North Hills',
    'Pembroke',
    'Peterson residence',
    'Rupert Towers IRA',
    'Striar IRA',
    'Tysens Lane IRA',
    'Union Tpke IRA',
    'Presbyterian Hospital',
    'Fierstein',
    'Rossi IRA',
    'Jamaica Hospital',
    'Kensington IRA',
    'East Tenafly IRA',
    'Hirsch Hillside Manor',
    'Bronx Apt IRA'
  ],
  AHRC_SUFFOLK: [
    'Waverly IRA',
    'Westhampton IRA',
    'Hamilton IRA',
    'Old field',
    'Westhampton ICF',
    'Shirley IRA',
    'Roanoke',
    'Tupper IRA',
    'Bellport IRA',
    'CENTEREACH',
    'Hawthorne',
    'Oakdale 2 IRA',
    'Mount Sinai',
    'Oakdale 1',
    'CENTRAL ISLIP',
    'Yaphank',
    'Bay Shore',
    'CORAM',
    'Holbrook',
    'DIX HILLS',
    'Southold'
  ],
  UCP_HOUSES_SUFFOLK_COUNTY: [
    'ACORN',
    'ATLANTIC',
    'BARTON',
    'BUSHWICK',
    'CHURCH',
    'CORNELIA',
    'DEXTER',
    'ELWOOD',
    'GEERY',
    'GILBERT',
    'HARRISON',
    'HEMLOCK',
    'INDIAN HEAD',
    'LAKESIDE',
    'LINCOLN',
    'MARTINGALE',
    'MAYFLOWER',
    'MEDIA',
    'NEWHAM',
    'NORMAN',
    'OLD TOWN',
    'PINCONE',
    'RAILROAD',
    'RANDALL',
    'ROE',
    'SALLY',
    'SHERYL CRESCENT',
    'SILVERLEAF',
    'TEED',
    'TEELE',
    'TRACY',
    "Marcus House",
    "The Children's Center at UCP",
    'UCP School'
  ],
  LIFESPIRE: [
    'Kaye Residence',
    'Rosedale House',
    'Ulster County',
    'Jumel St House',
    'South ave residence',
    'Margolis Residence'
  ],
  DDI: [
    'Dorsett IRA',
    'Ridge IRA',
    'Sayville ICF',
    'Spring Meadow',
    'Don Lane IRA',
    'Edgar Dr IRA',
    'Sagamore IRA',
    'Maridon Lane IRA',
    'Leslie Lane Residence',
    'Juniper Court Residence',
    'Chestnut Residant ',
    'Lake Avenue ',
    'Plymouth House',
    'Callahan residence ',
    'Blydenburgh',
    'Avalon house',
    'Birchwood house',
    'Vanderbilt House ',
    'Gardiner',
    'Whitman',
    'Mount Sinai Ave IRA',
    'Stony Hollow',
    'Greenlawn',
    'Browing Drive',
    'Spencer Ln',
    'Bellmore',
    'QUINTUCK IRA',
    'CHILDREN DAY PROGRAM (Smithtown Campus)',
    'CHILDREN DAY PROGRAM (Huntington Campus)',
    'CHILDREN DAY PROGRAM (Medford Campus)',
    'CHILDREN DAY PROGRAM (Ronkonkoma Campus)',
    'Adams Avenue Day Hab',
    'Church Street Day Hab',
    'Huntington Day Hab',
    'Lake Avenue Day Hab',
    'Meadow Glen Day Hab',
    'Medford Day Hab ',
    'Plainview Day Hab',
    'Riverhead Day Hab',
    'Main Street Day Hab',
    'Residential'
  ]
};

const initialDayState = days.reduce((acc, day) => {
  acc[day] = {
    date: '',
    shift1_start: '',
    shift1_end: '',
    shift2_start: '',
    shift2_end: '',
    doubleShift: false
  };
  return acc;
}, {});

function App() {
  const [employeeName, setEmployeeName] = useState('');
  const [client, setClient] = useState('');
  const [house, setHouse] = useState('');
  const [dayData, setDayData] = useState(initialDayState);
  const [formMessage, setFormMessage] = useState('');

  const housesForClient = useMemo(() => {
    if (!client) return [];
    return clientHouseMap[client] || [];
  }, [client]);

  const handleDayChange = (day, field, value) => {
    setDayData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value
      }
    }));
  };

  const handleDateChange = (day, value) => {
    let sanitizedValue = value;
    if (value) {
      const [year, month, dayOfMonth] = value.split('-').map(Number);
      const selectedDate = new Date(year, month - 1, dayOfMonth);
      const selectedDay = selectedDate.getDay();
      if (selectedDay !== dayIndexMap[day]) {
        alert(`Please select a ${day} date only.`);
        sanitizedValue = '';
      }
    }
    handleDayChange(day, 'date', sanitizedValue);
  };

  const toggleSecondShift = day => {
    setDayData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        doubleShift: !prev[day].doubleShift,
        shift2_start: '',
        shift2_end: ''
      }
    }));
  };

  const preventEnterSubmission = event => {
    if (event.key === 'Enter' && event.target.type !== 'submit') {
      event.preventDefault();
    }
  };

  const handleSubmit = event => {
    event.preventDefault();
    setFormMessage('');
    if (!employeeName || !client || !house) {
      alert('Please fill in Employee Name, Client, and House before submitting.');
      return;
    }

    let hasAtLeastOneDay = false;

    for (const day of days) {
      const {
        date,
        shift1_start,
        shift1_end,
        shift2_start,
        shift2_end
      } = dayData[day];

      const timeEntered = shift1_start || shift1_end || shift2_start || shift2_end;

      if (timeEntered && !date) {
        alert(`Please select a date for ${day} because you entered shift times.`);
        return;
      }

      if (date) {
        hasAtLeastOneDay = true;
      }
    }

    if (!hasAtLeastOneDay) {
      alert('Please enter at least one day of timesheet data.');
      return;
    }

    setFormMessage('Timesheet ready to submit.');
  };

  return (
    <div className="page">
      <form className="timesheet" onSubmit={handleSubmit} onKeyDown={preventEnterSubmission}>
        <h2>📋 Employee Details</h2>
        <div className="employee-section">
          <label>Employee Name</label>
          <input
            type="text"
            name="employee_name"
            required
            value={employeeName}
            onChange={event => setEmployeeName(event.target.value)}
            placeholder="Enter full name"
          />

          <label>Client Name</label>
          <select
            id="client"
            name="client"
            required
            value={client}
            onChange={event => {
              setClient(event.target.value);
              setHouse('');
            }}
          >
            <option value="">Select Client</option>
            <option value="AHRC_NYC">AHRC NYC</option>
            <option value="AHRC_SUFFOLK">AHRC Suffolk</option>
            <option value="UCP_HOUSES_SUFFOLK_COUNTY">UCP Houses Suffolk County</option>
            <option value="LIFESPIRE">Lifespire</option>
            <option value="DDI">Developmental Disabilities Institute (DDI)</option>
          </select>

          <label>House Name</label>
          <select
            id="house"
            name="house"
            value={house}
            required
            onChange={event => setHouse(event.target.value)}
            disabled={!client}
          >
            <option value="">Select House</option>
            {housesForClient.map(houseOption => (
              <option key={houseOption} value={houseOption}>
                {houseOption}
              </option>
            ))}
          </select>
        </div>

        <h2>📅 Weekly Shifts</h2>
        <p className="helper-text">
          You can type dates (MM/DD/YYYY) and times (HH:MM AM/PM) directly, or click the icons to use the picker.
        </p>

        <div id="daysContainer">
          {days.map(day => {
            const dayInfo = dayData[day];
            return (
              <div className="day" key={day}>
                <h3>{day}</h3>

                <label>Date</label>
                <input
                  type="date"
                  name={`${day}_date`}
                  placeholder="MM/DD/YYYY or use calendar"
                  value={dayInfo.date}
                  onChange={event => handleDateChange(day, event.target.value)}
                />
                <div className="input-hint">Type manually (e.g., 01/20/2026) or click calendar icon</div>

                <div className="row">
                  <div>
                    <label>Shift 1 Start Time</label>
                    <input
                      type="time"
                      name={`${day}_shift1_start`}
                      placeholder="HH:MM AM/PM"
                      value={dayInfo.shift1_start}
                      onChange={event => handleDayChange(day, 'shift1_start', event.target.value)}
                    />
                    <div className="input-hint">Type (e.g., 08:00 AM) or use clock</div>
                  </div>
                  <div>
                    <label>Shift 1 End Time</label>
                    <input
                      type="time"
                      name={`${day}_shift1_end`}
                      placeholder="HH:MM AM/PM"
                      value={dayInfo.shift1_end}
                      onChange={event => handleDayChange(day, 'shift1_end', event.target.value)}
                    />
                    <div className="input-hint">Type (e.g., 04:00 PM) or use clock</div>
                  </div>
                </div>

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name={`${day}_double_shift`}
                    checked={dayInfo.doubleShift}
                    onChange={() => toggleSecondShift(day)}
                  />
                  Double Shift (worked two separate shifts this day)
                </label>

                <div className={`second-shift ${dayInfo.doubleShift ? 'visible' : ''}`}>
                  <strong className="secondary-title">Second Shift</strong>
                  <div className="row">
                    <div>
                      <label>Shift 2 Start Time</label>
                      <input
                        type="time"
                        name={`${day}_shift2_start`}
                        placeholder="HH:MM AM/PM"
                        value={dayInfo.shift2_start}
                        disabled={!dayInfo.doubleShift}
                        onChange={event => handleDayChange(day, 'shift2_start', event.target.value)}
                      />
                    </div>
                    <div>
                      <label>Shift 2 End Time</label>
                      <input
                        type="time"
                        name={`${day}_shift2_end`}
                        placeholder="HH:MM AM/PM"
                        value={dayInfo.shift2_end}
                        disabled={!dayInfo.doubleShift}
                        onChange={event => handleDayChange(day, 'shift2_end', event.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button type="submit">✓ Submit Timesheet</button>
        {formMessage && <p className="success-message">{formMessage}</p>}
      </form>
    </div>
  );
}

export default App;
