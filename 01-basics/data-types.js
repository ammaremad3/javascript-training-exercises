console.log(typeof(100));          // "number"  رقم صحيح
console.log(typeof(73.9));         // "number" -> رقم عشري 
console.log(typeof(NaN));          // "number" -> NaN اختصار لـ Not a Number، إلا أنه قيمة خاصة تنتمي لنوع number في JavaScript
console.log(typeof("Water"));      // "string" -> 
console.log(typeof(false));        // "boolean" -> قيمة منطقية
console.log(typeof(9 != 11));      // "boolean" -> نتيجة المقارنة true ونوعها boolean

console.log("Orang" + "e");        // "Orange" -> دمج نصين باستخدام +
console.log("Orange" - "s");       // NaN -> الطرح للعمليات الحسابية فقط ويفشل مع النصوص
console.log("4" + "8");            // "48" -> دمج نصين لأن الطرفين نصوص
console.log("4" - "8");            // -4 -> الطرح يحول النصوص الرقمية لأرقام تلقائياً
console.log("name" + 3);           // "name3" -> وجود نص يحول الرقم لنص ويدمجهما
console.log("name" - 3);           // NaN -> فشل تحويل النص "name" إلى رقم
console.log(82 * "word");          // NaN -> الضرب يتطلب أرقاماً ويفشل مع النص

console.log(1 + "hello");          // "1hello" -> تحويل الرقم لنص ودمجه
console.log("hello" + 1);          // "hello1" -> تحويل الرقم لنص ودمجه
console.log(1 + true);             // 2 -> في العمليات الحسابية true تتحول إلى 1
console.log("hello" + true);       // "hellotrue" -> وجود نص يحول true إلى نص ويدمجها

console.log(typeof(Infinity));     // "number" -> اللانهاية تُصنف كقيمة رقمية
console.log(1 == '1');             // true -> مقارنة مرنة (تقارن القيمة فقط بعد تحويل النوع)
console.log(1 === '1');            // false -> مقارنة صارمة (تقارن القيمة والنوع معاً)