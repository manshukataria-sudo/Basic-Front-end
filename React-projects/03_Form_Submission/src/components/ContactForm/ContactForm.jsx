import style from "./Contact.module.css";
import { MdMessage } from "react-icons/md";
import { BsTelephone } from "react-icons/bs";
import Button from "../Button/Button";
import { useState } from "react";
export default function ContactForm() {
  const [info, setInfo] = useState({ name: "", email: "", text: "" });
  const submitHandler = (e) => {
    e.preventDefault();

    console.log(info);
    setInfo({ name: "", email: "", text: "" });
  };
  return (
    <div className={`${style.hero} container`}>
      <div className={style.form_div}>
        <div className={style.top_btn}>
          <Button Icon={MdMessage} text="VIA SUPPORT CHAT" />
          <Button Icon={BsTelephone} text="VIA CALL" />
        </div>

        <p className={style.formHeader}>
          <MdMessage fontSize="20px" />
          VIA EMAIL FORM
        </p>

        <form action="" onSubmit={submitHandler}>
          <div className={style.inputControl}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={info.name}
              onChange={(e) => setInfo({ ...info, name: e.target.value })}
            />
          </div>

          <div className={style.inputControl}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
            />
          </div>

          <div className={style.inputControl}>
            <label htmlFor="text">TEXT</label>
            <textarea
              id="text"
              name="text"
              rows={8}
              value={info.text}
              onChange={(e) => setInfo({ ...info, text: e.target.value })}
            />
          </div>

          <div>
            <Button text="SUBMIT" />
          </div>
        </form>
      </div>

      <div>
        <img src="/images/Service 24_7-pana 1.svg" alt="" />
      </div>
    </div>
  );
}
