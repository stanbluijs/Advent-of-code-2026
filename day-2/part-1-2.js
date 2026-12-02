import readFile from '../read-file.js';

async function process(path) {
    let countWp = 0;
    const wp = ['r', 'o', 'y', 'g', 'b', 'v'];

    for (const p of [...'rvbgyo']) {
        if (!path.includes(p)) {
            continue;
        }

        const length = [...path].filter(char => char === p).length;
        countWp += (length - 1) * 6;

        if (p === wp[0]) {
            countWp += 6;
            continue;
        }

        while(wp[0] !== p) {
            wp.push(wp.shift());
            countWp++;
        }
    }

    return countWp ;
}

try {
    const lines = await readFile('./input.txt');
    // const lines = await readFile('./example.txt');
    const result = await process(lines[0]);
    console.log(result);
} catch (error) {
    console.error(`Error: ${error.message}`);
}
