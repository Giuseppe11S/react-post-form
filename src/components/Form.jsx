import { useState } from "react";
import axios from "axios";

const Form = () => {

  // statlo dei campi del form
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,

  });

  // gestioe cambiamenti nei campi del form
  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value, });

  };

  // gestione invio form
  const handleSubmit = (e) => {

    e.preventDefault();
    axios
      .post("https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts", formData)
      .then((res) => {
        console.log("Post creato:", res.data);
        // Reset dei campi
        setFormData({ author: "", title: "", body: "", public: false });
      })
      .catch((err) => console.error("Errore:", err));

  };

  return (

    <div className="container-form">
      <h2> Blog</h2>

      <form onSubmit={handleSubmit} className="form-card">

        {/* Autore */}
        <div className="form-group">
          <label> Autore </label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        {/* Title */}
        <div className="form-group">
          <label> Titolo </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* testo */}
        <div className="form-group">
          <label> Testo del post</label>
          <textarea
            name="body"
            rows="5"
            value={formData.body}
            onChange={handleChange}
            required >
            </textarea>
        </div>

        {/* Checkbox */}
        <div className="form-group checkbox-group">
          <input

            type="checkbox"
            name="public"
            id="public"
            checked={formData.public}
            onChange={handleChange}
          />

          <label htmlFor="public">Pubblico il tuo post</label>
        </div>

        {/*submit */}
        <button type="submit" className="btn-submit">
          Pubblica
        </button>

      </form>
    </div>
  );
};

export default Form;
