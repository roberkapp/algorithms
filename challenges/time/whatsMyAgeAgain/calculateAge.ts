export function calculateAge(birthday: string) : number{
    const [year, month, day] = birthday.split('-').map(Number);
    let age = 2025 - year;

    const notValidDate = month > 11 || (month === 11 && day > 27);
    if(notValidDate) age--;
    return age;

}