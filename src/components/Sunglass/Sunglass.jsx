import { add, multiply, akhonVaagKorbo as divide } from '../../Utils/calculate';
import './Sunglass.css'

const Sunglass = () => {

    const first = 55;
    const second = 120;

    const sum = add (first, second)
    const mul = multiply(first, second)
    const div = divide (first, second)

    return (
        <div>

        </div>
    );
};

export default Sunglass;