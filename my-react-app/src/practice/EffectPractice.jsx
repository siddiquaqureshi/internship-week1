import { useState, useEffect} from 'react';

function EffectPractice() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        console.log('Component mounted');

        const timer = setInterval(() => {
            setSeconds(prev => prev+1);
        }, 1000);

        return () => {
            console.log('Cleaning up timer');
            clearInterval(timer);
        };
    }, []);

    return <p>Timer: {seconds} seconds</p>;
}

export default EffectPractice;