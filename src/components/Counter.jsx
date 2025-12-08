
import Button from "./Button.jsx";


// eslint-disable-next-line react/prop-types
function Counter({fruitCounter, setFruitCounter}) {
    return (
        <>
            <Button
                type="button"
                disabled={fruitCounter <= 0}
                clickHandler={() => setFruitCounter(fruitCounter - 1)}
            >
                -
            </Button>
            <p>{fruitCounter}</p>
            <Button
                type="button"
                clickHandler={() => setFruitCounter(fruitCounter + 1)}
            >
                +
            </Button>
        </>
    );
}

export default Counter;
