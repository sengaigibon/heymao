const wordsList: string[] = [
    '_', 'Aqui', 'comieza', 'tu', 'aventura', '.', '..', '...',
    'Tranformamos', 'tus', 'ideas', 'en', 'realidad', 'digital',
];

const STEP = 4;
const MAX_VALUE = wordsList.length * STEP;

const wording = document.getElementById('wording');
let value = 0;

function handleWheel(e: WheelEvent) {
    value += e.deltaY > 0 ? 1 : -1;
    value = Math.max(0, Math.min(value, MAX_VALUE));

    if (value % STEP === 0) {
        const index = value / STEP;
        if (wording && index < wordsList.length) {
            wording.textContent = wordsList[index];
        }
    }
}

window.addEventListener('wheel', handleWheel);
