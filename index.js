const bcrypt = require('bcryptjs');
const crypto = require('crypto'); // Viene incluido en Node.js, no hay que instalar nada

async function demostracion() {
    const password = "Emirck2027";

    console.log(`--- TRABAJANDO CON LA CLAVE: "${password}" --- \n`);

    // 1. DEMOSTRACIÓN CON SHA-256 (Siempre es igual)
    // Se usa para archivos o integridad, NO para contraseñas
    const hashSimple1 = crypto.createHash('sha256').update(password).digest('hex');
    const hashSimple2 = crypto.createHash('sha256').update(password).digest('hex');

    console.log("--- HASH SIMPLE (SHA-256) ---");
    console.log("Intento 1:", hashSimple1);
    console.log("Intento 2:", hashSimple2);
    console.log("¿Son idénticos?: ✅ SÍ (Determinismo puro)");

    // 2. DEMOSTRACIÓN CON BCRYPT (Cambia por seguridad)
    // Se usa para contraseñas porque añade "Salt" (Sal)
    const hashBcrypt1 = await bcrypt.hash(password, 12);
    const hashBcrypt2 = await bcrypt.hash(password, 12);

    console.log("\n--- HASH CON BCRYPT ---");
    console.log("Intento 1:", hashBcrypt1);
    console.log("Intento 2:", hashBcrypt2);
    console.log("¿Son idénticos?: ❌ NO (Por el Salt)");

    // 3. LA MAGIA DE LA VERIFICACIÓN
    console.log("\n--- VERIFICACIÓN ---");
    const coinciden = await bcrypt.compare(password, hashBcrypt1);
    console.log("¿Bcrypt reconoce la clave aunque el hash sea diferente?:", coinciden ? "✅ SÍ" : "❌ NO");
}

demostracion();