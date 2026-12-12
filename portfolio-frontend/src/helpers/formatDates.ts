// Dates from the API are "YYYY-MM-DD". new Date() reads that format as midnight UTC,
// so format in UTC too; otherwise visitors west of UTC see the previous month.
export const formatDate = (date: string | null | undefined) => {
    if (!date) return 'Present'

    return new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    })
}

export const formatDateReturnYear = (date: string | null | undefined) => {
    if (!date) return 'Present'

    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        timeZone: 'UTC'
    })
}
