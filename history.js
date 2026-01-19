// history.js - Upload History Logic

function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem("uploadHistory") || "[]");
    const tableBody = document.getElementById("historyTable");
    
    if (!tableBody) return;
    
    if (history.length === 0) {
      const noHistoryMsg = window.translate ? window.translate.get('noHistory') : 'No upload history yet';
      const startUploadingMsg = window.translate ? window.translate.get('startUploading') : 'Start uploading files to see them here';
      
      tableBody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; color: #666; padding: 40px;">
            <div style="font-size: 48px; margin-bottom: 10px;">📭</div>
            <div style="font-size: 16px;">${noHistoryMsg}</div>
            <div style="font-size: 14px; margin-top: 8px;">${startUploadingMsg}</div>
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = history.map((item, index) => {
      const date = new Date(item.date);
      const formattedDate = date.toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
      });
      const formattedTime = date.toLocaleTimeString('en-IN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });

      // Get file type icon
      let typeIcon = "📄";
      if (item.fileType.includes("image")) {
        typeIcon = "🖼️";
      } else if (item.fileType.includes("pdf")) {
        typeIcon = "📄";
      }

      return `
        <tr>
          <td>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 20px;">${typeIcon}</span>
              <span>${item.fileName}</span>
            </div>
          </td>
          <td>${item.fileType}</td>
          <td>${(item.fileSize / 1024).toFixed(1)} KB</td>
          <td>
            <div>${formattedDate}</div>
            <div style="font-size: 12px; color: #666;">${formattedTime}</div>
          </td>
        </tr>
      `;
    }).join("");
  } catch (e) {
    console.error("Failed to load history:", e);
    const tableBody = document.getElementById("historyTable");
    if (tableBody) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; color: #dc2626; padding: 20px;">
            ⚠️ Failed to load history. Please try again.
          </td>
        </tr>
      `;
    }
  }
}

// Clear history function
function clearHistory() {
  const confirmMsg = window.translate ? window.translate.get('confirmClearHistory') || 'Are you sure you want to clear all upload history?' : 'Are you sure you want to clear all upload history?';
  
  if (confirm(confirmMsg)) {
    try {
      localStorage.removeItem("uploadHistory");
      loadHistory();
      const successMsg = window.translate ? window.translate.get('historyCleared') || 'History cleared successfully!' : 'History cleared successfully!';
      alert(successMsg);
    } catch (e) {
      console.error("Failed to clear history:", e);
      alert("Failed to clear history.");
    }
  }
}

// Add clear history button
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  if (container && document.getElementById("historyTable")) {
    const clearBtnText = window.translate ? window.translate.get('clearHistory') : '🗑️ Clear History';
    const clearBtn = document.createElement("button");
    clearBtn.textContent = clearBtnText;
    clearBtn.className = "btn btn-danger";
    clearBtn.style.marginTop = "10px";
    clearBtn.onclick = clearHistory;
    
    const card = container.querySelector(".card");
    if (card) {
      card.appendChild(clearBtn);
    }
  }
});