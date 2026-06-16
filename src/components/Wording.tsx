import { set } from 'astro:schema';
import { useEffect, useRef, useState } from 'preact/hooks';

const wordsList: string[] = [
    '_', 'Aqui', 'comieza', 'tu', 'aventura', '.', '..', '...',
    'Tranformamos', 'tus', 'ideas', 'en', 'realidad', 'digital',
];

const STEP: number = 4;
const MAX_VALUE: number = wordsList.length * STEP;

export default function Wording() {
    const [wording, setWording] = useState('_');
    const value = useRef(1);
    

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            value.current += e.deltaY > 0 ? 1 : -1;
            console.log(value.current);
            switch (true) {
                case value.current < 0:
                    value.current = 0;
                    setWording('_');
                    return;
                case value.current > MAX_VALUE:
                    value.current = MAX_VALUE;;
                    setWording(wordsList[wordsList.length - 1]);
                    return;
            }
            
            const next = value.current;
            if (next % STEP === 0) {
                const index = next / STEP;
                if (index < wordsList.length) {
                    setWording(wordsList[index]);
                }
            }
        };

        window.addEventListener('wheel', handleWheel);
        return () => window.removeEventListener('wheel', handleWheel);
    }, []);

    return <span style="font-size: 3.6em;">{wording}</span>;
}
