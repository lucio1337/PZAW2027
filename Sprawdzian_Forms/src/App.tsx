import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from "react";
import './App.css'

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

interface Guest {
  id: number
  name: string
  email: string
  phone: string
  ticketType: string
}

interface FormData {
  name: string
  email: string
  phone: string
  ticketType: string
}

interface GuestFormProps {
  onSubmit: (guest: Guest) => void;
}

function GuestItem({ id, name, email, phone, ticketType }: Guest) {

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
            {phone}
          </div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">
            {ticketType}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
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

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    ticketType: ""
  });





  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>();

  function validateForm(formData: FormData) {
    const errors: Partial<Record<keyof FormData, string>> = {};

    let name = formData.name;
    let email = formData.email;
    let phone = formData.phone;
    let ticketType = formData.ticketType;


    // if (imie.length < 3 || imie.length > 20) {
    //   errors.imie = "Imię musi mieć od 3 do 20 znaków!";
    // }
    // if (rasa.length == 0) {
    //   errors.rasa = "Musisz wybrać rasę!";
    // }
    // if (klasa.length == 0) {
    //   errors.klasa = "Musisz wybrać klasę!";
    // }
    // if (poziom < 1 || poziom > 100) {
    //   errors.poziom = "Poziom musi być od 1 do 100!";
    // }
    // if (opis.length > 200) {
    //   errors.opis = "Opis może mieć maksymalnie 200 znaków!";
    // }


    return errors;
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, type, value } = event.target;
    const checked = (event.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]:
        type === "checkbox" ? checked
          : type === "number" ? (value === "" ? 0 : Number(value))
            : value,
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

    const newCharacter: Guest = {
      id: Date.now(),
      ...formData,
    };
    onSubmit(newCharacter);
    console.log("Formularz poprawny!")
  }


  return (
    <form onSubmit={handleSubmit}>

      <div className="mb-3">
        <label className="form-label">
          Imię i nazwisko
        </label>
        <input
          type="text"
          className="form-control is-invalid"
          name='name'
          placeholder="Jan Kowalski"
        />
        <div className="invalid-feedback">
          Podaj poprawne imię i nazwisko.
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Adres e-mail
        </label>
        <input
        name='email'
          type="text"
          className="form-control is-invalid"
          placeholder="test@sci.edu"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">
          Adres e-mail
        </label>
        <input
        name='phoneNo'
          type="text"
          className="form-control is-invalid"
          placeholder="667886231"
        />
      </div>
      <div className="mb-3">
        <label className="form-label">
          Rodzaj biletu
        </label>
        <select name="ticketType" id="ticketType">
          <option value="Standard">Standard</option>
          <option value="Student">Student</option>
          <option value="VIP">VIP</option>
          <option value="Premium">Premium</option>
          <option value="Speaker">Speaker</option>
        </select>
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

  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  
  function createGuest(newGuest: Guest) {
    setGuests(prev => [...prev, newGuest]);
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
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>
              <GuestForm onSubmit={createGuest}></GuestForm>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {guests.map(g =>
                  <GuestItem key={g.id} {...g}></GuestItem>
                )}

              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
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
