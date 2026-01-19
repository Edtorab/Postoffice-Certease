// main.js – CertEase Upload & Compress with Certificate Selection (Stable Version)

const portalRequirements = {
  "aaple-sarkar": {
    name: "Aaple Sarkar",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "death", "age", "nationality"]
  },
  "mahadbt": {
    name: "MahaDBT",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "other"]
  },
  "mahaeschol": {
    name: "MahaEschol",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth"]
  },
  "mahait": {
    name: "MahaIT",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "death", "age", "other"]
  },
  "digilocker": {
    name: "DigiLocker",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "death", "age", "nationality", "other"]
  },
  "e-district": {
    name: "e-District Maharashtra",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "death", "age", "nationality", "other"]
  },
  "other": {
    name: "Other Portal",
    maxSize: 250,
    formats: ["PDF"],
    eligibleDocs: ["income", "caste", "residence", "birth", "death", "age", "nationality", "other"]
  }
};

// Certificate Names
function getCertTypeName(certType) {
  const names = {
    income: "Income_Certificate",
    caste: "Caste_Certificate",
    residence: "Residence_Certificate",
    birth: "Birth_Certificate",
    death: "Death_Certificate",
    age: "Age_Certificate",
    nationality: "Nationality_Certificate",
    other: "Other_Document"
  };
  return names[certType] || certType;
}

function getPortalName(portalKey) {
  return portalRequirements[portalKey]?.name || portalKey;
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  const certTypeEl = document.getElementById("certType");
  const portalEl = document.getElementById("portal");
  const eligibilityCheck = document.getElementById("eligibilityCheck");
  const fileInput = document.getElementById("fileInput");
  const uploadBox = document.getElementById("uploadBox");
  const selectionMessage = document.getElementById("selectionMessage");

  if (!certTypeEl || !portalEl || !eligibilityCheck || !fileInput || !uploadBox) return;

  function checkUploadEligibility() {
    const certType = certTypeEl.value;
    const portal = portalEl.value;
    const isChecked = eligibilityCheck.checked;

    selectionMessage.style.display = "none";
    selectionMessage.textContent = "";

    if (!certType || !portal) {
      fileInput.disabled = true;
      uploadBox.style.opacity = "0.5";
      uploadBox.textContent = "📂 Select Certificate Type and Portal First";
      eligibilityCheck.disabled = true;
      eligibilityCheck.checked = false;
      return;
    }

    eligibilityCheck.disabled = false;
    const portalInfo = portalRequirements[portal];

    if (portalInfo && !portalInfo.eligibleDocs.includes(certType)) {
      selectionMessage.innerHTML = `⚠️ ${getCertTypeName(certType)} may not be accepted by ${portalInfo.name}.`;
      selectionMessage.style.background = "#fff3cd";
      selectionMessage.style.color = "#856404";
      selectionMessage.style.display = "block";
    } else if (portalInfo) {
      selectionMessage.innerHTML = `✅ ${getCertTypeName(certType)} is eligible for ${portalInfo.name}.`;
      selectionMessage.style.background = "#d1e7dd";
      selectionMessage.style.color = "#0f5132";
      selectionMessage.style.display = "block";
    }

    if (isChecked) {
      fileInput.disabled = false;
      uploadBox.style.opacity = "1";
      uploadBox.textContent = "📁 Click to Upload Certificates (JPEG, PNG, PDF)";
    } else {
      fileInput.disabled = true;
      uploadBox.style.opacity = "0.7";
      uploadBox.textContent = "📂 Check eligibility to enable upload";
    }
  }

  certTypeEl.addEventListener("change", checkUploadEligibility);
  portalEl.addEventListener("change", checkUploadEligibility);
  eligibilityCheck.addEventListener("change", checkUploadEligibility);

  uploadBox.addEventListener("click", () => {
    if (!fileInput.disabled) fileInput.click();
  });

  fileInput.addEventListener("change", () => handleUpload(fileInput));

  checkUploadEligibility();
});

// Handle Upload
async function handleUpload(input) {
  const files = Array.from(input.files || []);
  if (!files.length) return;

  const certType = document.getElementById("certType").value;
  const portal = document.getElementById("portal").value;
  const eligibilityCheck = document.getElementById("eligibilityCheck").checked;
  const portalInfo = portalRequirements[portal];
  const maxSizeKB = portalInfo?.maxSize || 250;
  const tableBody = document.getElementById("fileTable");
  const maxWidth = 800;
  const quality = 0.7;

  tableBody.innerHTML = "";

  for (const file of files) {
    const row = document.createElement("tr");
    const previewCell = document.createElement("td");
    const nameCell = document.createElement("td");
    const sizeCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const infoCell = document.createElement("td");

    nameCell.textContent = file.name;
    sizeCell.textContent = (file.size / 1024).toFixed(1) + " KB";
    previewCell.textContent = "⏳ Processing...";
    infoCell.textContent = "Processing...";
    row.append(previewCell, nameCell, sizeCell, actionCell, infoCell);
    tableBody.appendChild(row);

    try {
      let outputBlob;

      if (file.type.startsWith("image/")) {
        let compressedImg = await imageCompression(file, {
          maxWidthOrHeight: maxWidth,
          initialQuality: quality,
          useWebWorker: true,
        });

        outputBlob = await imageToPDF(compressedImg);
        const img = document.createElement("img");
        img.src = URL.createObjectURL(compressedImg);
        img.style.width = "60px";
        img.style.borderRadius = "4px";
        previewCell.innerHTML = "";
        previewCell.appendChild(img);
      } else if (file.type === "application/pdf") {
        outputBlob = await compressPDF(file, maxWidth, quality);
        previewCell.textContent = "📄 PDF";
      }

      const newFileName = `${getCertTypeName(certType)}_${Date.now()}.pdf`;
      const downloadBtn = document.createElement("button");
      downloadBtn.textContent = "Download PDF";
      downloadBtn.className = "btn btn-primary";
      downloadBtn.onclick = () => downloadFile(outputBlob, newFileName);
      actionCell.appendChild(downloadBtn);

      saveToHistory(newFileName, file.type, outputBlob.size, certType, portal);
      infoCell.textContent = `✅ ${(outputBlob.size / 1024).toFixed(1)}KB ready for ${getPortalName(portal)}`;
    } catch (err) {
      infoCell.textContent = "❌ Error: " + err.message;
    }
  }
}

// Helpers
async function imageToPDF(imageBlob) {
  const pdfDoc = await PDFLib.PDFDocument.create();
  const bytes = await imageBlob.arrayBuffer();
  const img = imageBlob.type === "image/png"
    ? await pdfDoc.embedPng(bytes)
    : await pdfDoc.embedJpg(bytes);
  const page = pdfDoc.addPage([img.width, img.height]);
  page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes], { type: "application/pdf" });
}

async function compressPDF(pdfBlob, maxWidth, quality) {
  try {
    const pdfData = await pdfBlob.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
    const newPdfDoc = await PDFLib.PDFDocument.create();

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;

      let imageBlob = await new Promise(r => canvas.toBlob(r, "image/jpeg", quality));
      const imgBytes = await imageBlob.arrayBuffer();
      const pdfImage = await newPdfDoc.embedJpg(imgBytes);
      const pdfPage = newPdfDoc.addPage([pdfImage.width, pdfImage.height]);
      pdfPage.drawImage(pdfImage, { x: 0, y: 0, width: pdfImage.width, height: pdfImage.height });
    }
    const pdfBytes = await newPdfDoc.save();
    return new Blob([pdfBytes], { type: "application/pdf" });
  } catch {
    return pdfBlob;
  }
}

function downloadFile(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function saveToHistory(fileName, fileType, fileSize, certType, portal) {
  const history = JSON.parse(localStorage.getItem("uploadHistory") || "[]");
  history.unshift({
    fileName,
    fileType,
    fileSize,
    certType: getCertTypeName(certType),
    portal: getPortalName(portal),
    date: new Date().toISOString(),
  });
  if (history.length > 50) history.length = 50;
  localStorage.setItem("uploadHistory", JSON.stringify(history));
}
