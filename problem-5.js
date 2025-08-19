function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid"
    }
    if (marks.length === 0) {
        return {
            finalScore: 0,
            pass: 0,
            fail: 0
        };
    }
    let outputObj = { finalScore: 0, pass: 0, fail: 0 }
    let totalMarks = 0;
    for (let mark of marks) {
        totalMarks += mark;
        if (mark >= 40) {
            outputObj.pass++
        }
        else {
            outputObj.fail++
        }
    }
    outputObj.finalScore = Math.round(totalMarks / marks.length);
    return outputObj;
}


console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));

