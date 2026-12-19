let ball=prompt("Imtihondan olgan ballingizni kiriting:");

if (ball<=100 && ball>=90) {
    console.log("A'lo");
}

else if (ball<90 && ball>=70) {
    console.log("Yaxshi");
}

else if (ball<70 && ball>=60) {
    console.log("Qoniqarli");
}

else if (ball<60 && ball>=0) {
    console.log("Qoniqarsiz");
}
else {
    console.log("Notog'ri ball kiritdingiz");
}