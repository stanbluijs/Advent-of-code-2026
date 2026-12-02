import readFile from '../read-file.js';

async function process(lines) {
	const map = [];

	lines.sort();
	lines = lines.slice(1);

	let currentCount = 0;
	let currentId = lines[0];
	for (let i = 0; i <= lines.length - 1; i++) {
		const id = lines[i];
		if (id === currentId) {
			currentCount++;
			if (i < lines.length - 1) {
				continue;
			}
		}

		map.push({id: currentId, count: currentCount});

		currentCount = 1;
		currentId = id;
	}

	map.sort((elA, elB) => {
		return elA.count > elB.count ? -1 : 1;
	} );

	return map[0].id * map[1].id * map[2].id;
}



try {
    const lines = await readFile('./input.txt');
	// const lines = await readFile('./example.txt');
    const result = await process(lines);
    console.log(result);
} catch (error) {
    console.error(`Error: ${error.message}`);
}
