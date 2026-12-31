// רשימת הסרטונים. סרטון חדש = שורה חדשה כאן, וכל הקישורים והספירה שלו עובדים מיד.
// slug: השם באנגלית שמופיע בקישור. לא לשנות אותו אחרי שהקישור פורסם.
// image: תמונה מתוך site/ שתופיע בתצוגה המקדימה בוואטסאפ ובפייסבוק.
// imageSize: רוחב וגובה של image, אם הוא לא 1280 על 720. לפייסבוק מתאים יחס של 1.91, כמו 2400 על 1256.
export const VIDEOS = [
  { slug: "tu-bishvat", youtube: "p11mwvJL4NI", title: "טו טו טו בשבט", image: "/tu-bishvat.jpg" },
  { slug: "body", youtube: "Ok6mcR5A2GU", title: "זה הגוף שלי", image: "/share/body.jpg", imageSize: [2400, 1256] },
  { slug: "seasons", youtube: "SuUSIe-au2c", title: "עונות השנה", image: "/seasons.jpg" },
];

// מקורות ההגעה. id הוא החלק האחרון בקישור.
export const SOURCES = [
  { id: "facebook", title: "עמוד הפייסבוק" },
  { id: "qr", title: "סריקת קוד QR" },
  { id: "whatsapp", title: "ערוץ הוואטסאפ" },
  { id: "site", title: "לחיצה באתר" },
  { id: "friends", title: "משפחה וחברים" },
];

export const youtubeUrl = (v) => `https://www.youtube.com/watch?v=${v.youtube}`;
