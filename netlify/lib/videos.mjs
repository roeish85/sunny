// רשימת הסרטונים. סרטון חדש = שורה חדשה כאן, וכל הקישורים והספירה שלו עובדים מיד.
// slug: השם באנגלית שמופיע בקישור. לא לשנות אותו אחרי שהקישור פורסם.
// image: תמונה מתוך site/ שתופיע בתצוגה המקדימה בוואטסאפ ובפייסבוק.
// imageSize: רוחב וגובה של image, אם הוא לא 1280 על 720. לפייסבוק מתאים יחס של 1.91, כמו 2400 על 1256.
// url: קישור שלא מוביל לסרטון, כמו הרשמה לערוץ. preview ו-subtitle: שתי השורות בתצוגה המקדימה שלו.
export const VIDEOS = [
  { slug: "tu-bishvat", youtube: "p11mwvJL4NI", title: "טו טו טו בשבט", image: "/tu-bishvat.jpg" },
  { slug: "body", youtube: "Ok6mcR5A2GU", title: "זה הגוף שלי", image: "/share/body.jpg", imageSize: [2400, 1256] },
  { slug: "seasons", youtube: "SuUSIe-au2c", title: "עונות השנה", image: "/seasons.jpg" },
  { slug: "color-train", youtube: "zOsipLJQL1s", title: "רכבת הצבעים", image: "/share/color-train.jpg", imageSize: [2400, 1256] },
  { slug: "subscribe", url: "https://www.youtube.com/@sunny.kids.babies?sub_confirmation=1", title: "הרשמה לערוץ", preview: "הרשמה לערוץ סאני ביוטיוב 🌞", subtitle: "שירים חינוכיים לגן ולבית", image: "/share/home.jpg", imageSize: [2400, 1256] },
];

// מקורות ההגעה. id הוא החלק האחרון בקישור, שתי אותיות.
// path: כשהקישור מחולק לתת-מקור, למשל fb/wn. id הוא השם שנשמר בספירה.
// old: שמות קודמים. קישורים שכבר פורסמו ממשיכים לעבוד ונספרים יחד עם החדשים.
// only: מקור ששייך רק לקישור אחד. except: קישור שהמקור לא מוצג אצלו.
export const SOURCES = [
  { id: "fb", old: ["facebook"], title: "פוסטים בפייסבוק", except: "subscribe" },
  { id: "fb-p", path: "fb/p", old: ["fb", "facebook"], title: "פוסטים בפייסבוק", only: "subscribe" },
  { id: "fb-wn", path: "fb/wn", old: ["bt"], title: "כפתור ״צפייה עכשיו״ בפייסבוק", only: "subscribe" },
  { id: "qr", title: "סריקת קוד QR" },
  { id: "wa", old: ["whatsapp"], title: "ערוץ הוואטסאפ" },
  { id: "sh", title: "יוטיוב Shorts" },
  { id: "st", old: ["site"], title: "לחיצה באתר" },
  { id: "fr", old: ["friends"], title: "משפחה וחברים" },
];

// name: החלק שאחרי הסרטון בקישור, או השם שנשמר בספירה. תת-מקור לא מוכר נספר במקור הראשי.
export const findSource = (name = "", slug) => {
  const mine = SOURCES.filter((s) => (!s.only || s.only === slug) && s.except !== slug);
  const match = (n) => mine.find((s) => s.id === n || s.path === n || s.old?.includes(n));
  return match(name) ?? match(name.split("/")[0]);
};

export const youtubeUrl = (v) => v.url ?? `https://www.youtube.com/watch?v=${v.youtube}`;
