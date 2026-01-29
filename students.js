// parte 1
const students = [];
//parte 2
 function IsValidGrade(n) {
    return Numbe.isFinite(n) && n >=0 && n <= 10;
 }
//parte 3
 function calcAverage (grades){
    let sum = 0;
    for (const g of grades) sum += g;
    return Number ((sum / grades.length). tofixed(2));
 }
 //parte 4 
 function addStudent(name, g1, g2, g3) {
    if(typeof name !== 'string' || name.trim() === '') {
        throw new Error('Nombre Invalido')
    }

    const grades = [Number(g1), Number(g2), Number(g3)];
    for (const g of grades){
        if (!isValidGrades(g)) throw new Error (`Calificacion Invalida: ${g}`);
    }

    const avg = calcAverage(grades);
    const pass = avg >= 6.0;

    students.push({ name: name.trim(), grades, avg, pass });
 }

 //parte 5 
function listStudents() {
    console.log('\n=== LISTA DE ESTUDIANTES ===');
    for (const s of students){
        const estado = s.pass ? 'Aprobado' : 'Reprobado';
        console.log(
            `- ${s.name}: [${s.grades.join(', ')}] -> Prom: ${s.avg} (${estado})`
        );
    }
}

function classAverage() {
    if (students.lenght === 0) return 0;

    let acc = 0;
    for (const s of students) acc += s.avg;

    return Number((acc / students.length).toFixed(2));
}

function topN(n = 3){
    const copy = students.slice();
    copy.sort((a, b) => b.avg - a.avg);
    return copy.slice(0, n);
}

(function main(){
    try{
        addStudent('Ana', 9, 8.5, 7);
        addStudent('Luis', 5, 6, 6.5);
        addStudent('Marta', 10, 9.5, 9);

        listStudents();

        console.log('\n Promedio del grupo:', classAverage());
        const top =topN(2);
        console.log('\n Top 2 promedios:');
        for (const s of top){
            console.log(`* ${s.name}: ${s.avg}`);
        }
    }catch (err){
        console.error('ERROR:', err.message);
    }
    })()