export const formatDate = (date: string | null | undefined) => {

    if (!date) return 'Present'
    // const [day, month, year] = date.split("-").map(Number);

    // const newDate = new Date(year, month - 1, day);

    const newDate = new Date(date?.replace('/-/g', '/'));

    return newDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
    })
}

export const formatDateReturnYear = (date: string | null | undefined) =>{

    if(!date) return 'Present'
    const newDate = new Date(date?.replace('/-/g', '/'));

    return newDate.toLocaleDateString('en-US', {
        year: 'numeric'
    })


}