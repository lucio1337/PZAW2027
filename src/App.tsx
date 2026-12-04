import { useState } from "react";



interface Postac {
  id: number
  imie: string
  rasa: string
  klasa: string
  poziom: number
  opis: string
  publiczna: boolean
}
interface FormData {
  imie: string
  rasa: string
  klasa: string
  poziom: number
  opis: string
  publiczna: boolean
}

interface CharacterFormProps {
  onSubmit: (character: Postac) => void;
  editingCharacter: Postac | null;
  onEdit: (character: Postac) => void;
  formData: FormData;
setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

interface CharacterProps extends Postac {
  onEdit: (character: Postac) => void;
}



function Character({ id, imie, rasa, klasa, poziom, opis, publiczna, onEdit }: CharacterProps) {


  const character = { id, imie, rasa, klasa, poziom, opis, publiczna };
  return (
    <section key={id}>
      <h1>Imię: {imie}</h1>
      <h3>Rasa: {rasa} | Klasa: {klasa}</h3>
      <h3>Poziom: {poziom}</h3>
      <h4>Opis: {opis}</h4>
      <h4>Publiczna postać: {publiczna == true ? "tak" : "nie"}</h4>
      <button onClick={() => onEdit(character)}>
        Edytuj
      </button>
    </section>
  );
}


function CharacterForm({ onSubmit, editingCharacter, formData, setFormData }: CharacterFormProps) {






  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>();
  const iloscZnakow = formData.opis.length;



  function validateForm(formData: FormData) {
    const errors: Partial<Record<keyof FormData, string>> = {};

    let imie = formData.imie;
    let rasa = formData.rasa;
    let klasa = formData.klasa;
    let poziom = formData.poziom;
    let opis = formData.opis;


    if (imie.length < 3 || imie.length > 20) {
      errors.imie = "Imię musi mieć od 3 do 20 znaków!";
    }
    if (rasa.length == 0) {
      errors.rasa = "Musisz wybrać rasę!";
    }
    if (klasa.length == 0) {
      errors.klasa = "Musisz wybrać klasę!";
    }
    if (poziom < 1 || poziom > 100) {
      errors.poziom = "Poziom musi być od 1 do 100!";
    }
    if (opis.length > 200) {
      errors.opis = "Opis może mieć maksymalnie 200 znaków!";
    }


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

    const newCharacter: Postac = {
      id: Date.now(),
      ...formData,
    };
    onSubmit(newCharacter);
    console.log("Formularz poprawny!")
    resetForm();
  }

  function resetForm(){
    setFormData({
    imie: "",
    rasa: "",
    klasa: "",
    poziom: 1,
    opis: "",
    publiczna: true,
  });
  }

  return (
    <form action="" onSubmit={handleSubmit}>
      <label htmlFor="imie">Imię:</label>
      <input value={formData.imie} style={{backgroundColor: errors?.imie ?'red' : 'white'}} onChange={handleChange} type="text" id="imie" name="imie" placeholder="Imię postaci" />
      {errors?.imie && (
        <p className="error">
          {errors.imie}
        </p>
      )}
      <label htmlFor="rasa">Rasa:</label>
      <select value={formData.rasa} style={{backgroundColor: errors?.rasa ?'red' : 'white'}} onChange={handleChange} name="rasa" id="rasa">
        <option value=""></option>
        <option value="Człowiek">Człowiek</option>
        <option value="Elf">Elf</option>
        <option value="Krasnolud">Krasnolud</option>
        <option value="Ork">Ork</option>
      </select>
      {errors?.rasa && (
        <p className="error">
          {errors.rasa}
        </p>
      )}
      <label htmlFor="klasa">Klasa:</label>
      <select value={formData.klasa} style={{backgroundColor: errors?.klasa ?'red' : 'white'}} onChange={handleChange} name="klasa" id="klasa">
        <option value=""></option>
        <option value="Wojownik">Wojownik</option>
        <option value="Mag">Mag</option>
        <option value="Łucznik">Łucznik</option>
      </select>
      {errors?.klasa && (
        <p className="error">
          {errors.klasa}
        </p>
      )}
      <label htmlFor="poziom">Poziom:</label>
      <input value={formData.poziom} style={{backgroundColor: errors?.poziom ?'red' : 'white'}} onChange={handleChange} type="number" name="poziom" id="poziom" />
      {errors?.poziom && (
        <p className="error">
          {errors.poziom}
        </p>
      )}
      <label htmlFor="opis">Opis:</label>
      <textarea value={formData.opis} style={{backgroundColor: errors?.opis ?'red' : 'white'}} onChange={handleChange} name="opis" id="opis">

      </textarea>
      <p>{iloscZnakow+"/200"}</p>
      {errors?.opis && (
        <p className="error">
          {errors.opis}
        </p>
      )}
      <label htmlFor="publiczna">Postać publiczna:</label>
      <input checked={formData.publiczna} onChange={handleChange} type="checkbox" name="publiczna" id="publiczna" />
      <button type="submit">{editingCharacter==null ? "Dodaj postać" : "Edytuj postać"}</button>
      <input onClick={resetForm} type="button" value={"Wyczyść pola"}/>
    </form>
  );
}




function App() {

  const [characters, setCharacters] = useState<Postac[]>([]);
  const [editingCharacter, setEditingCharacter] = useState<Postac | null>(null);
  const [formData, setFormData] = useState<FormData>({
  imie: "",
  rasa: "",
  klasa: "",
  poziom: 1,
  opis: "",
  publiczna: true,
});

function onSubmit(character: Postac) {
  if (editingCharacter) {
    setCharacters(prev => prev.map(c => c.id === editingCharacter.id ? { ...character, id: editingCharacter.id } : c));
    setEditingCharacter(null);
  } else {
    setCharacters(prev => [...prev, character]);
  }
}


  function onEdit(editCharacter: Postac) {
  setEditingCharacter(editCharacter);

  setFormData({
    imie: editCharacter.imie,
    rasa: editCharacter.rasa,
    klasa: editCharacter.klasa,
    poziom: editCharacter.poziom,
    opis: editCharacter.opis,
    publiczna: editCharacter.publiczna
  });
}

  return (
    <main>
      <CharacterForm onSubmit={onSubmit} onEdit={onEdit} setFormData={setFormData} formData={formData} editingCharacter={editingCharacter}></CharacterForm>
      {characters && characters.map(c =>
        <Character key={c.id} {...c} onEdit={onEdit} />
      )}
    </main>
  );
}

export default App;
