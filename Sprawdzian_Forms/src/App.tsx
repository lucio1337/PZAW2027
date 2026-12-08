import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from "react";
import './App.css'

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phoneNo: "+48501123456",
    ticketType: "Standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phoneNo: "+48602123456",
    ticketType: "VIP",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phoneNo: "+48603123456",
    ticketType: "Student",
  },
];

interface Guest {
  id: number
  name: string
  email: string
  phoneNo: string
  ticketType: string
}

interface GuestItemProps extends Guest {
  onDelete: (id: number) => void;
}

interface FormData {
  name: string
  email: string
  phoneNo: string
  ticketType: string
}

interface GuestFormProps {
  onSubmit: (guest: Guest) => void;
}

function GuestItem({ id, name, email, phoneNo, ticketType, onDelete }: GuestItemProps) {

  let initials = "";
  let spaceIndex = name.indexOf(" ");
  initials += name[0];
  initials += name[spaceIndex + 1];

  return (
    <article className="list-group-item px-0 py-3">

      <div className="d-flex align-items-center gap-3">

        <div className="guest-avatar">
          {initials}
        </div>

        <div className="flex-grow-1">
          <div className="fw-semibold">
            {name}
          </div>
          <div className="small text-secondary">
            {email}
          </div>
          <div className="small text-secondary">
            {phoneNo}
          </div>
        </div>

        <div className="text-end">
          <span className={ticketType == "Standard" ? "badge bg-primary" :
            ticketType == "Student" ? "badge bg-success" :
              ticketType == "Premium" ? "badge bg-dark" :
                ticketType == "Speaker" ? "badge bg-info" : "badge bg-warning"}>
            {ticketType}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={() => onDelete(id)}
            >
              Usuń
            </button>
          </div>
        </div>

      </div>
    </article>

  );
}


function GuestForm({ onSubmit }: GuestFormProps) {

  const emptyForm: FormData = { name: "", email: "", phoneNo: "", ticketType: "" };

  const [formData, setFormData] = useState<FormData>(emptyForm);





  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>();

  function validateEmail(email: string) {
    let isGood = false;
    let atIndex = email.indexOf('@')
    if (email.length >= 3 && atIndex != email.length - 1 && atIndex != 0 && atIndex != -1) {
      isGood = true;
    }
    return isGood;
  }

  function validatePhoneNumber(phone: string) {
    let isGood = false;
    let noSpaceNumber = "";
    let plusIndex = phone.indexOf("+");

    if (plusIndex == 0) {
      noSpaceNumber += phone[0];
      for (let index = 1; index < phone.length; index++) {
        if (phone[index] != " " && /\d/.test(phone[index])) {
          noSpaceNumber += phone[index];
        }
      }
      if (noSpaceNumber.length == 12) {
        isGood = true;
      }
    } else {
      for (let index = 0; index < phone.length; index++) {
        if (phone[index] != " " && /\d/.test(phone[index])) {
          noSpaceNumber += phone[index];
        }
      }
      if (noSpaceNumber.length == 9) {
        isGood = true;
      }
    }

    return isGood;
  }

  function validateForm(formData: FormData) {
    const errors: Partial<Record<keyof FormData, string>> = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phoneNo.trim();
    const ticketType = formData.ticketType;

    let spaceIndex = name.lastIndexOf(" ");


    if (name.length == 0 || name.length < 3 || (name[0].toUpperCase() !== name[0] || name[spaceIndex + 1].toUpperCase() !== name[spaceIndex + 1])) {
      errors.name = "Imię i nazwisko musi mieć minimum 3 znaki, oraz oba człony z dużej litery!";
    }
    if (!validateEmail(email)) {
      errors.email = "Podaj poprawny email!";
    }
    if (!validatePhoneNumber(phone)) {
      errors.phoneNo = "Podaj dobry numer telefonu!";
    }
    if (ticketType == "") {
      errors.ticketType = "Wybierz typ!";
    }

    return errors;
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]:
        value
    }));
  }



  function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();
    
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.error("Formularz ma błedy!");
      return;
    }

    const cleanPhone = formData.phoneNo.replace(/\s/g, "");

    const newGuest: Guest = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      phoneNo: cleanPhone.startsWith("+") ? cleanPhone : "+48" + cleanPhone,
      ticketType: formData.ticketType,
    };
    onSubmit(newGuest);
    setFormData(emptyForm);
    setErrors(undefined);
    console.log("Formularz poprawny!")
  }


  return (
    <form onSubmit={handleSubmit}>

      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>
        <input
          style={{ backgroundColor: errors?.name ? 'red' : 'olive' }}
          value={formData.name}
          type="text"
          className={errors?.name ? "form-control is-invalid" : "form-control"}
          name='name'
          placeholder="Jan Kowalski"
          onChange={handleChange}
        />
        {errors?.name && (
          <div className="invalid-feedback">
            {errors.name}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">
          Adres e-mail
        </label>
        <input
          onChange={handleChange}
          value={formData.email}
          style={{ backgroundColor: errors?.email ? 'red' : 'olive' }}
          name='email'
          type="text"
          className={errors?.email ? "form-control is-invalid" : "form-control"}
          placeholder="test@sci.edu"
        />
        {errors?.email && (
          <div className="invalid-feedback">
            {errors.email}
          </div>
        )}

      </div>
      <div className="mb-3">
        <label className="form-label">
          Numer telefonu
        </label>
        <input
          onChange={handleChange}
          value={formData.phoneNo}
          style={{ backgroundColor: errors?.phoneNo ? 'red' : 'olive' }}
          name='phoneNo'
          type="text"
          className={errors?.phoneNo ? "form-control is-invalid" : "form-control"}
          placeholder="667886231"
        />
        {errors?.phoneNo && (
          <div className="invalid-feedback">
            {errors.phoneNo}
          </div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">
          Rodzaj biletu
        </label>
        <select value={formData.ticketType} className={errors?.ticketType ? "form-control is-invalid" : "form-control"} onChange={handleChange} name="ticketType" id="ticketType" style={{ backgroundColor: errors?.ticketType ? 'red' : 'olive' }} >
          <option value="">Wybierz bilet</option>
          <option value="Standard">Standard</option>
          <option value="Student">Student</option>
          <option value="VIP">VIP</option>
          <option value="Premium">Premium</option>
          <option value="Speaker">Speaker</option>
        </select>
        {errors?.ticketType && (
          <div className="invalid-feedback">
            {errors.ticketType}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Dodaj uczestnika
      </button>

    </form>
  );
}

function App() {

  const initialPlaces = 10;
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [searchedName, setSearchedName] = useState("");
  const [ticketFilter, setTicketFilter] = useState("");

  const filteredGuests = guests.filter(g => {
    const matchesName = g.name.toLowerCase().includes(searchedName.trim().toLowerCase());
    const matchesTicket = ticketFilter === "" || g.ticketType === ticketFilter;

    return matchesName && matchesTicket;
  });


  const leftPlaces = initialPlaces - guests.length;
  const registeredGuests = guests.length;
  const isRegisterClosed = leftPlaces === 0;

  function createGuest(newGuest: Guest) {
    setGuests(prev => [...prev, newGuest]);

  }

  function deleteGuest(id: number) {
    setGuests(prev => prev.filter(p => p.id != id))
  }



  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {registeredGuests} <span className="fs-6 text-secondary">/ {initialPlaces}</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {leftPlaces}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className={isRegisterClosed ? "badge bg-danger fs-6" : "badge bg-success fs-6"} >
                  {isRegisterClosed ? 'Rejestracja zamknięta' : 'Rejestracja otwarta'}
                </span>
              </div>
            </div>
          </div>
        </div>


        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          {!isRegisterClosed && (
            <div className="col-lg-4">
              <section className="card shadow-sm p-4">
                <h2 className="h5 fw-bold mb-3">
                  Dodaj uczestnika
                </h2>
                <GuestForm onSubmit={createGuest}></GuestForm>
              </section>
            </div>
          )}
          {isRegisterClosed && (
            <div className="col-lg-4">
              <div className="alert alert-danger text-center">
                Przepraszamy, wszystkie miejsca zostały już zajęte!
              </div>
            </div>
          )}



          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    onChange={(e) => setSearchedName(e.target.value)}
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select style={{ width: '20%' }} className="form-control" onChange={(e) => setTicketFilter(e.target.value)}>
                    <option value="">Wszystkie bilety</option>
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {filteredGuests.length == 0 ? (<div className="col-lg-4">
                  <div className="alert alert-danger text-center">
                    Brak uczestników spełniających kryteria wyszukiwania.
                  </div>
                </div>) : filteredGuests.map(g =>
                  <GuestItem key={g.id} {...g} onDelete={deleteGuest}></GuestItem>
                )}

              </div>




            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
