/**
 * js/app.js
 * Jembatan Pengontrol UI / DOM Manipulator (Mendukung Multi-format: HEX & BINARY)
 */

document.addEventListener("DOMContentLoaded", () => {
    // Tangkap elemen-elemen kontrol input
    const form = document.getElementById("des-form");
    const inputDataEl = document.getElementById("input-data");
    const inputKeyEl = document.getElementById("input-key");
    const formatDataEl = document.getElementById("format-data");
    const formatKeyEl = document.getElementById("format-key");
    const modeEncryptEl = document.getElementById("mode-encrypt");
    const btnReset = document.getElementById("btn-reset");

    // Tangkap elemen kontainer output
    const outputSection = document.getElementById("output-section");
    const finalResultEl = document.getElementById("final-result");
    const resultModeLabel = document.getElementById("result-mode-label");
    
    const initialPermTable = document.getElementById("ip-result-bin");
    const tableKeyBody = document.getElementById("key-schedule-body");
    const tableRoundBody = document.getElementById("round-feistel-body");
    const sboxContainer = document.getElementById("sbox-details-container");

    // Perubahan placeholder otomatis menyesuaikan tipe pilihan dropdown format
    formatDataEl.addEventListener("change", () => {
        inputDataEl.placeholder = formatDataEl.value === "HEX" ? "Contoh HEX: 0123456789ABCDEF" : "Masukkan 64 karakter biner (0 atau 1)";
        inputDataEl.value = "";
    });
    formatKeyEl.addEventListener("change", () => {
        inputKeyEl.placeholder = formatKeyEl.value === "HEX" ? "Contoh HEX: 133457799BBCDFF1" : "Masukkan 64 karakter biner (0 atau 1)";
        inputKeyEl.value = "";
    });

    // Event Handler saat form dijalankan
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Bersihkan semua spasi kosong bawaan hasil copas bit biner user
        let rawData = inputDataEl.value.trim().replace(/\s+/g, "");
        let rawKey = inputKeyEl.value.trim().replace(/\s+/g, "");
        
        let formatData = formatDataEl.value;
        let formatKey = formatKeyEl.value;
        let isEncrypt = modeEncryptEl.checked;

        let finalDataHex = "";
        let finalKeyHex = "";

        // VALIDASI & STANDARISASI INPUT DATA KE FORMAT HEX UTAMA
        if (formatData === "HEX") {
            if (!/^[0-9A-F]{16}$/i.test(rawData)) {
                alert("Format Data HEX salah! Harus tepat 16 karakter Heksadesimal (0-9, A-F).");
                return;
            }
            finalDataHex = rawData.toUpperCase();
        } else {
            if (!/^[01]{64}$/.test(rawData)) {
                alert("Format Data BINER salah! Harus tepat 64 karakter biner (0 atau 1) tanpa simbol lain.");
                return;
            }
            finalDataHex = binToHex(rawData); // Konversi biner ke hex memakai helper des.js
        }

        // VALIDASI & STANDARISASI INPUT KUNCI KE FORMAT HEX UTAMA
        if (formatKey === "HEX") {
            if (!/^[0-9A-F]{16}$/i.test(rawKey)) {
                alert("Format Kunci HEX salah! Harus tepat 16 karakter Heksadesimal (0-9, A-F).");
                return;
            }
            finalKeyHex = rawKey.toUpperCase();
        } else {
            if (!/^[01]{64}$/.test(rawKey)) {
                alert("Format Kunci BINER salah! Harus tepat 64 karakter biner (0 atau 1) tanpa simbol lain.");
                return;
            }
            finalKeyHex = binToHex(rawKey);
        }

        // Jalankan kalkulasi core logika DES di des.js
        let result = isEncrypt ? encryptDES(finalDataHex, finalKeyHex) : decryptDES(finalDataHex, finalKeyHex);

        // Tampilkan visualisasi data ke tabel-tabel web
        renderOutput(result);
    });

    // Reset Form & Sembunyikan Panel Output kembali
    btnReset.addEventListener("click", () => {
        form.reset();
        outputSection.classList.add("hidden");
        inputDataEl.placeholder = "Contoh HEX: 0123456789ABCDEF";
        inputKeyEl.placeholder = "Contoh HEX: 133457799BBCDFF1";
    });

    // FUNGSI INTI UNTUK RENDERING ELEMEN HASIL KE TABEL-TABEL WEB
    function renderOutput(data) {
        outputSection.classList.remove("hidden");
        
        // 1. Tampilkan Hasil Akhir (HEX + BINER Sekaligus)
        resultModeLabel.innerText = data.mode === "Enkripsi" ? "Ciphertext Hasil Enkripsi:" : "Plaintext Hasil Dekripsi:";
        finalResultEl.innerHTML = `
            <div class="text-[11px] text-emerald-200 uppercase font-sans font-bold tracking-wider mb-0.5">Format HEX:</div>
            <div class="text-xl md:text-2xl font-bold tracking-widest text-white mb-3">${data.outputHex}</div>
            <div class="text-[11px] text-emerald-200 uppercase font-sans font-bold tracking-wider mb-0.5 border-t border-emerald-500/20 pt-2">Format BINER (64-bit):</div>
            <div class="text-xs md:text-sm tracking-wide break-all font-medium text-emerald-100">${formatBitGroup(hexToBin(data.outputHex))}</div>
        `;

        // 2. Render Hasil Initial Permutation (IP)
        initialPermTable.innerText = formatBitGroup(data.initialPermutation);

        // 3. Render Tabel Key Schedule
        tableKeyBody.innerHTML = "";
        data.keyLog.forEach(row => {
            const tr = document.createElement("tr");
            tr.className = "border-b hover:bg-gray-50/80 transition-colors";
            tr.innerHTML = `
                <td class="p-2.5 text-center font-bold text-slate-500">${row.round}</td>
                <td class="p-2.5 text-center text-indigo-600 font-bold bg-indigo-50/30">${row.shiftCount}</td>
                <td class="p-2.5 text-slate-600">${formatBitGroup(row.c)}</td>
                <td class="p-2.5 text-slate-600">${formatBitGroup(row.d)}</td>
                <td class="p-2.5 text-emerald-600 font-bold">${row.keyHex}</td>
            `;
            tableKeyBody.appendChild(tr);
        });

        // 4. Render Tabel 16 Putaran Feistel
        tableRoundBody.innerHTML = "";
        sboxContainer.innerHTML = "";

        data.rounds.forEach(round => {
            const tr = document.createElement("tr");
            tr.className = "border-b hover:bg-gray-50/80 transition-colors";
            tr.innerHTML = `
                <td class="p-2.5 text-center font-bold text-slate-500">${round.round}</td>
                <td class="p-2.5 text-slate-500">${formatBitGroup(round.inputL)}</td>
                <td class="p-2.5 text-purple-700 font-semibold">${formatBitGroup(round.inputR)}</td>
                <td class="p-2.5 text-emerald-600 font-bold">${round.subkeyHex}</td>
                <td class="p-2.5 text-slate-600">${formatBitGroup(round.fOutputP)}</td>
                <td class="p-2.5 text-slate-500">${formatBitGroup(round.outputL)}</td>
                <td class="p-2.5 text-indigo-700 font-bold">${formatBitGroup(round.outputR)}</td>
            `;
            tableRoundBody.appendChild(tr);

            // 5. Bangun Panel Visualisasi Detail S-Box Per Ronde
            const sboxCard = document.createElement("div");
            sboxCard.className = "bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-4";
            
            let sboxItemsHtml = "";
            round.sBoxDetails.forEach(s => {
                sboxItemsHtml += `
                    <div class="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-center">
                        <span class="block text-xs font-bold text-rose-600 mb-1.5 tracking-wider">S-Box ${s.sBoxIndex}</span>
                        <div class="text-[10px] text-left space-y-1 font-mono text-slate-600">
                            <div>In (6-bit): <span class="bg-amber-100 font-semibold px-1 text-slate-800">${s.input6Bit}</span></div>
                            <div>Baris (b1b6): <span class="font-semibold text-slate-700">${s.rowInt}</span></div>
                            <div>Kolom (b2-b5): <span class="font-semibold text-slate-700">${s.colInt}</span></div>
                            <div class="text-emerald-600 font-bold pt-0.5 border-t border-slate-200/60 mt-1">Out (4-bit): ${s.output4Bit}</div>
                        </div>
                    </div>
                `;
            });

            sboxCard.innerHTML = `
                <h4 class="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                    <span class="text-indigo-500">▶</span> Detail Substitusi S-Box Ronde ${round.round}
                </h4>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    ${sboxItemsHtml}
                </div>
            `;
            sboxContainer.appendChild(sboxCard);
        });
        
        // Pemicu smooth scrolling otomatis ke bawah saat proses hitung selesai
        outputSection.scrollIntoView({ behavior: "smooth" });
    }

    // Fungsi pemecah baris biner rapat menjadi kelompok per 4 bit agar tidak melelahkan mata
    function formatBitGroup(binStr) {
        if (!binStr) return "";
        return binStr.match(/.{1,4}/g).join(" ");
    }
});