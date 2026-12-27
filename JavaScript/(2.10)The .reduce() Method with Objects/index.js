import {studentsArr} from './studentsArr.js';

function calculateClassAverage(studentsArr) {
    const totalGrades = studentsArr.reduce(function(total, currentStudents) {
        return total + currentStudents.grade
    },0)
    return totalGrades / studentsArr.length
}

console.log(calculateClassAverage(studentsArr))