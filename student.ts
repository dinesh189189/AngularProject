class students
{
    sno:number;
    sname:string;
    constructor(sno:number,sname:string)
    {
        this.sno=sno;
        this.sname=sname;
    }
    print()
    {
        console.log("sno:"+this.sno+" sname:"+this.sname);
    }
}
var s1 = new students(1,"Kannababu");
s1.print();