import './App.css'
import companyLogo from "./assets/screenshot-logo.png"
import React from "react";
import Counter from "./components/Counter.jsx";
import Button from "./components/Button.jsx";
import InputDetails from "./components/InputDetails.jsx";

function App() {
    const [bananas, setBananas] = React.useState(0);
    const [strawberries, setStrawberries] = React.useState(0);
    const [apples, setApples] = React.useState(0);
    const [kiwis, setKiwis] = React.useState(0);

    const [firstName, setFirstName] = React.useState('');
    const [lastName, setLastName] = React.useState('');
    const [age, setAge] = React.useState('');
    const [zipcode, setZipcode] = React.useState('');
    const [deliveryFrequency, setDeliveryFrequency] = React.useState('Weekly');
    const [deliveryMoment, setDeliveryMoment] = React.useState('day');
    const [comments, setComments] = React.useState('');
    const [agreeToTerms, toggleAgreeToTerms] = React.useState(false);


    function handleSubmit(e) {
        e.preventDefault();
        console.log(
            bananas, strawberries, apples, kiwis,
            firstName, lastName, age, zipcode, deliveryFrequency, deliveryMoment, comments, agreeToTerms
        );
    }


    function resetButton() {
        setBananas(0);
        setStrawberries(0);
        setApples(0);
        setKiwis(0);
    }

    return (
        <>
            <div className="outer-container">
                <span><img src={companyLogo} alt="Bedrijfslogo"/></span>
            <h1>Fruitmand bezorgservice</h1>
            <section>
                <div className="inner-container">
                <article className="fruit-container">
                    <h3>🍌 Bananen</h3>
                    <Counter
                        fruitCounter={bananas}
                        setFruitCounter={setBananas}
                    />
                </article>
                <article className="fruit-container">
                    <h3>🍓 Aardbeien</h3>
                    <Counter
                        fruitCounter={strawberries}
                        setFruitCounter={setStrawberries}
                    />
                </article>
                <article className="fruit-container">
                    <h3>🍏 Appels</h3>
                    <Counter
                        fruitCounter={apples}
                        setFruitCounter={setApples}
                    />
                </article>
                <article className="fruit-container">
                    <h3>🥝 Kiwi's</h3>
                    <Counter
                        fruitCounter={kiwis}
                        setFruitCounter={setKiwis}
                    />
                </article>
                </div>
                <Button className="reset-button" type="button" clickHandler={resetButton}>Reset</Button>
            </section>
            <form onSubmit={handleSubmit} className="form-container">
                <section>
                    <InputDetails
                        name="firstName"
                        label="Voornaam"
                        inputType="text"
                        value={firstName}
                        changeHandler={setFirstName}
                        />
                </section>
                <section>
                    <InputDetails
                        name="lastName"
                        label="Achternaam"
                        inputType="text"
                        value={lastName}
                        changeHandler={setLastName}
                    />
                </section>
                <section>
                    <InputDetails
                        name="age"
                        label="Leeftijd"
                        inputType="number"
                        value={age}
                        changeHandler={setAge}
                    />
                </section>
                <section>
                    <InputDetails
                        name="zipcode"
                        label="Postcode"
                        inputType="text"
                        value={zipcode}
                        changeHandler={setZipcode}
                    />
                </section>
                <section>
                    <label htmlFor="delivery-frequency">Bezorgfrequentie</label>
                    <select
                        name="delivery"
                        id="delivery-frequency"
                        value={deliveryFrequency}
                        onChange={(e) => setDeliveryFrequency(e.target.value)}
                    >
                        <option value="weekly">Iedere week</option>
                        <option value="every-two-weeks">Om de week</option>
                        <option value="monthly">Iedere maand</option>
                    </select>
                </section>
                <section>
                    <input
                        type="radio"
                        value="day"
                        name="delivery-moment"
                        id="delivery-moment-day"
                        checked={deliveryMoment === 'day'}
                        onChange={(e) => setDeliveryMoment(e.target.value)}
                    />
                    <label htmlFor="delivery-moment-day">Overdag</label>
                    <input
                        type="radio"
                        value="night"
                        name="delivery-moment"
                        id="delivery-moment-night"
                        checked={deliveryMoment === 'night'}
                        onChange={(e) => setDeliveryMoment(e.target.value)}
                    />
                    <label htmlFor="delivery-moment-night">'s Avonds</label>
                </section>
                <section>
                    <label htmlFor="comment">Opmerking</label>
                    <textarea
                        name="comment-area"
                        id="comment"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        cols="40"
                        rows="6">
                        </textarea>
                </section>
                <section>
                    <input
                        type="checkbox"
                        name="terms-and-conditions"
                        id="terms-and-conditions-button"
                        onClick={() => toggleAgreeToTerms(!agreeToTerms)}
                        required
                    />
                    <label htmlFor="terms-and-conditions-button">Ik ga akkoord met de voorwaarden</label>
                </section>
                <button className="submit-button" type="submit">Verzend</button>
            </form>
            </div>
        </>
    )
}

export default App
