let currentSelectedParent = document.querySelector('.family-unit');

function selectParent(element) {
    document.querySelectorAll('.family-unit').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    currentSelectedParent = element;
    event.stopPropagation();
}

function addNewMember() {
    const nameInput = document.getElementById('name-input-box');
    const name = nameInput.value.trim();
    if (!name) { alert("اكتب الاسم أولاً"); return; }

    let parentGen = 1;
    for (let i = 1; i <= 7; i++) {
        if (currentSelectedParent.classList.contains('gen-' + i)) {
            parentGen = i; break;
        }
    }
    let childGen = parentGen + 1;
    if (childGen > 7) childGen = 7;

    const childrenRow = currentSelectedParent.querySelector('.children-row');
    const newUnit = document.createElement('div');
    newUnit.className = `family-unit gen-${childGen}`;
    newUnit.onclick = function(e) { selectParent(this); e.stopPropagation(); };
    newUnit.innerHTML = `<div class="node-luxury"><div class="name-display">${name}</div></div><div class="children-row"></div>`;
    childrenRow.appendChild(newUnit);
    nameInput.value = "";
}

function deleteSelectedMember() {
    if (currentSelectedParent.classList.contains('gen-1')) return alert("لا يمكن حذف الجد صافي!");
    if (confirm("حذف الاسم وكل ذريته؟")) {
        currentSelectedParent.remove();
        currentSelectedParent = document.querySelector('.gen-1');
        currentSelectedParent.classList.add('selected');
    }
}

function saveAs4K() {
    document.body.classList.add('hide-ui');
    html2canvas(document.getElementById('capture-zone'), { scale: 4, useCORS: true }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'shajarat-al-bu-ali.png';
        link.href = canvas.toDataURL();
        link.click();
        document.body.classList.remove('hide-ui');
    });
}