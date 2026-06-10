"use strict";
class student {
    sno;
    sname;
    constructor(sno, sname) {
        this.sno = sno;
        this.sname = sname;
    }
    print() {
        console.log("sno:" + this.sno + " sname:" + this.sname);
    }
}
var s1 = new student(1, "Kannababu");
s1.print();
