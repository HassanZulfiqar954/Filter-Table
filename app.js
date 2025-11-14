const data = [
    { name: "Apple", category: "A", type: "Fruit" },
    { name: "Banana", category: "A", type: "Fruit" },
    { name: "Carrot", category: "B", type: "Vegetable" },
    { name: "Dragonfruit", category: "A", type: "Fruit" },
    { name: "Eggplant", category: "B", type: "Vegetable" }
  ];

  const tableBody = document.getElementById("tableBody");
  const searchInput = document.getElementById("searchName");
  const categorySelect = document.getElementById("filterCategory");

  function renderTable(rows) {
    tableBody.innerHTML = "";
    rows.forEach(item => {
      const tableRow = document.createElement("tr");
      tableRow.innerHTML = `
        <td>${item.name}</td>
        <td>${item.category}</td>
        <td>${item.type}</td>
      `;
      tableBody.appendChild(tableRow);
    });
  }


  function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    const catValue = categorySelect.value;

    const filtered = data.filter(item => {
      return (
        item.name.toLowerCase().includes(searchValue) &&
        (catValue === "" || item.category === catValue)
      );
    });

    renderTable(filtered);
  }


  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);

  renderTable(data);