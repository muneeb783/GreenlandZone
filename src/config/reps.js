/* Sales representatives, shown by "Find your sales representative" on the
   Contact page. One entry per person:

     {
       name: 'Full name',
       phone: '0300 1234567',        // shown, and dialled when tapped
       whatsapp: '923001234567',     // optional: 92 then the number without its first 0
       districts: ['Sahiwal', 'Okara'], // spelled as in districts.js
     },

   Two people can share a district; both are shown. A district nobody covers
   shows the hotline. */
export const REPS = [];

export const repsFor = (district) => REPS.filter((rep) => rep.districts.includes(district));
