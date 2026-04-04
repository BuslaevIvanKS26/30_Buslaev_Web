class Card {
  #id;
  #name;
  #description;
  #imageUrl;
  #subscribers;

  constructor(id, name, description, imageUrl, subscribers) {
    this.#id = id;
    this.#name = name;
    this.#description = description;
    this.#imageUrl = imageUrl;
    this.#subscribers = subscribers;
  }

  getId() { return this.#id; }
  getName() { return this.#name; }
  setName(name) { this.#name = name; }
  getDescription() { return this.#description; }
  setDescription(desc) { this.#description = desc; }
  getImageUrl() { return this.#imageUrl; }
  setImageUrl(url) { this.#imageUrl = url; }
  getSubscribers() { return this.#subscribers; }
  setSubscribers(subs) { this.#subscribers = subs; }

  render(isEditMode) {
    const article = document.createElement("article");
    article.className = `card ${this.getTypeClass()}`;
    article.dataset.id = this.#id;

    const header = document.createElement("header");
    header.className = "card-header";

    const h3 = document.createElement("h3");
    h3.className = `card-name ${isEditMode ? "editable-field" : ""}`;
    h3.contentEditable = isEditMode;
    h3.innerText = this.#name;

    const badge = document.createElement("span");
    badge.className = "card-type-badge";
    badge.innerText = this.getTypeName();

    header.append(h3, badge);

    const figure = document.createElement("figure");
    figure.className = "card-image-container";

    const img = document.createElement("img");
    img.src = this.#imageUrl;
    img.alt = this.#name;
    img.className = "card-image";

    figure.appendChild(img);

    const pDesc = document.createElement("p");
    pDesc.className = `card-desc ${isEditMode ? "editable-field" : ""}`;
    pDesc.contentEditable = isEditMode;
    pDesc.innerText = this.#description;

    const statsDiv = document.createElement("div");
    statsDiv.className = "card-stats";

    const specificInfoContainer = document.createElement("div");
    specificInfoContainer.innerHTML = this.getSpecificInfo(isEditMode);

    const subsDiv = document.createElement("div");
    subsDiv.innerHTML = `Подписчиков: <span class="subs-count ${isEditMode ? "editable-field" : ""}" contenteditable="${isEditMode}">${this.#subscribers}</span> млн`;

    statsDiv.append(specificInfoContainer, subsDiv);

    article.append(header, figure, pDesc, statsDiv);

    if (isEditMode) {
      const footer = document.createElement("footer");
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-delete";
      deleteBtn.innerText = "Удалить карту";
      deleteBtn.onclick = () => app.deleteCard(this.#id);

      footer.appendChild(deleteBtn);
      article.appendChild(footer);

      this.addEditListeners(article);
    }

    return article;
  }

  getTypeClass() { return "default"; }
  getTypeName() { return "Блогер"; }
  getSpecificInfo(isEditMode) { return ""; }

  addEditListeners(cardElement) {
    const fields = cardElement.querySelectorAll(".editable-field");
    fields.forEach((field) => {
      field.addEventListener("blur", () => {
        this.updateDataFromDOM(cardElement);
        app.saveToStorage();
      });
      field.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          field.blur();
        }
      });
    });
  }

  updateDataFromDOM(cardElement) {
    this.#name = cardElement.querySelector(".card-name").innerText;
    this.#description = cardElement.querySelector(".card-desc").innerText;
    const subsEl = cardElement.querySelector(".subs-count");
    if (subsEl) this.#subscribers = subsEl.innerText;
    this.updateSpecificDataFromDOM(cardElement);
  }

  updateSpecificDataFromDOM(cardElement) {}

  toJSON() {
    return {
      id: this.#id,
      name: this.#name,
      description: this.#description,
      imageUrl: this.#imageUrl,
      subscribers: this.#subscribers
    };
  }
}

class GameCard extends Card {
  #favoriteGame;

  constructor(id, name, description, imageUrl, subscribers, favoriteGame) {
    super(id, name, description, imageUrl, subscribers);
    this.#favoriteGame = favoriteGame;
  }

  getFavoriteGame() { return this.#favoriteGame; }
  setFavoriteGame(game) { this.#favoriteGame = game; }

  getTypeClass() { return "game"; }
  getTypeName() { return "Игровой"; }

  getSpecificInfo(isEditMode) {
    const editableClass = isEditMode ? "editable-field" : "";
    const editableAttr = isEditMode ? 'contenteditable="true"' : "";
    return `<div>Любимая игра: <strong class="${editableClass}" ${editableAttr} data-key="favoriteGame">${this.#favoriteGame}</strong></div>`;
  }

  updateSpecificDataFromDOM(cardElement) {
    const gameEl = cardElement.querySelector('[data-key="favoriteGame"]');
    if (gameEl) this.#favoriteGame = gameEl.innerText;
  }

  toJSON() {
    return { ...super.toJSON(), favoriteGame: this.#favoriteGame, type: "GameCard" };
  }
}

class EntertainmentCard extends Card {
  #uploadFrequency;

  constructor(id, name, description, imageUrl, subscribers, uploadFrequency) {
    super(id, name, description, imageUrl, subscribers);
    this.#uploadFrequency = uploadFrequency;
  }

  getUploadFrequency() { return this.#uploadFrequency; }
  setUploadFrequency(freq) { this.#uploadFrequency = freq; }

  getTypeClass() { return "entertainment"; }
  getTypeName() { return "Развлекательный"; }

  getSpecificInfo(isEditMode) {
    const editableClass = isEditMode ? "editable-field" : "";
    const editableAttr = isEditMode ? 'contenteditable="true"' : "";
    return `<div>Частота выхода: <strong class="${editableClass}" ${editableAttr} data-key="frequency">${this.#uploadFrequency}</strong></div>`;
  }

  updateSpecificDataFromDOM(cardElement) {
    const freqEl = cardElement.querySelector('[data-key="frequency"]');
    if (freqEl) this.#uploadFrequency = freqEl.innerText;
  }

  toJSON() {
    return { ...super.toJSON(), uploadFrequency: this.#uploadFrequency, type: "EntertainmentCard" };
  }
}

class EducationalCard extends Card {
  #topic;

  constructor(id, name, description, imageUrl, subscribers, topic) {
    super(id, name, description, imageUrl, subscribers);
    this.#topic = topic;
  }

  getTopic() { return this.#topic; }
  setTopic(topic) { this.#topic = topic; }

  getTypeClass() { return "educational"; }
  getTypeName() { return "Познавательный"; }

  getSpecificInfo(isEditMode) {
    const editableClass = isEditMode ? "editable-field" : "";
    const editableAttr = isEditMode ? 'contenteditable="true"' : "";
    return `<div>Тематика: <strong class="${editableClass}" ${editableAttr} data-key="topic">${this.#topic}</strong></div>`;
  }

  updateSpecificDataFromDOM(cardElement) {
    const topicEl = cardElement.querySelector('[data-key="topic"]');
    if (topicEl) this.#topic = topicEl.innerText;
  }

  toJSON() {
    return { ...super.toJSON(), topic: this.#topic, type: "EducationalCard" };
  }
}

class App {
  #cards;
  #isEditMode;

  constructor() {
    this.#cards = [];
    this.#isEditMode = false;
    this.init();
  }

  init() {
    this.loadFromStorage();
    if (this.#cards.length === 0) {
      this.loadDemoData();
    }
    this.renderSite();
  }

  loadDemoData() {
    this.#cards = [
      new GameCard(1, "Kuplinov ► Play", "Легендарный летсплейщик", "images/kuplinov.jpg", 17.2, "Cuphead"),
      new EntertainmentCard(2, "MrBeast", "Челленджи и деньги", "images/mrbeast.jpg", 466, "Еженедельно"),
      new EducationalCard(3, "Utopia Show", "Научпоп простыми словами", "images/utopia.jpg", 6.26, "Наука")
    ];
    this.saveToStorage();
  }

  renderSite() {
    const oldHeader = document.querySelector('header');
    const oldMain = document.querySelector('main');
    if (oldHeader) oldHeader.remove();
    if (oldMain) oldMain.remove();

    const header = document.createElement("header");
    header.innerHTML = `
      <h1>Коллекция Блогеров</h1>
      <p>Выбирай или добавляй своего персонажа!</p>
      <div class="controls">
        <span>Режим: <strong>${this.#isEditMode ? "Редактирование" : "Просмотр"}</strong></span>
        <button id="toggleModeBtn" class="btn-toggle ${this.#isEditMode ? "active" : ""}">
          ${this.#isEditMode ? "Выключить редактор" : "Включить редактор"}
        </button>
        ${this.#isEditMode ? '<button id="addCardBtn" class="btn-add">+ Добавить карту</button>' : ""}
        <button id="resetBtn" class="btn-reset">🔄 Сброс</button>
      </div>
    `;
    document.body.prepend(header);

    document.getElementById("toggleModeBtn").addEventListener("click", () => this.toggleEditMode());
    document.getElementById("resetBtn").addEventListener("click", () => {
      if (confirm("Сбросить всё?")) { localStorage.clear(); location.reload(); }
    });
    if (this.#isEditMode) {
      document.getElementById("addCardBtn").addEventListener("click", () => this.showAddForm());
    }

    const main = document.createElement("main");
    main.className = "cards-grid";

    this.#cards.forEach((card) => {
      main.appendChild(card.render(this.#isEditMode));
    });

    document.body.appendChild(main);
  }

  toggleEditMode() {
    this.#isEditMode = !this.#isEditMode;
    this.renderSite();
  }

  deleteCard(id) {
    if (confirm("Удалить эту карту?")) {
      this.#cards = this.#cards.filter((c) => c.getId() !== id);
      this.saveToStorage();
      this.renderSite();
    }
  }

  saveToStorage() {
    const dataToSave = this.#cards.map((c) => c.toJSON());
    localStorage.setItem("ytCardsCollection", JSON.stringify(dataToSave));
  }

  loadFromStorage() {
    const stored = localStorage.getItem("ytCardsCollection");
    if (stored) {
      const parsed = JSON.parse(stored);
      this.#cards = parsed.map((item) => {
        if (item.type === "GameCard")
          return new GameCard(item.id, item.name, item.description, item.imageUrl, item.subscribers, item.favoriteGame);
        if (item.type === "EntertainmentCard")
          return new EntertainmentCard(item.id, item.name, item.description, item.imageUrl, item.subscribers, item.uploadFrequency);
        if (item.type === "EducationalCard")
          return new EducationalCard(item.id, item.name, item.description, item.imageUrl, item.subscribers, item.topic);
        return new Card(item.id, item.name, item.description, item.imageUrl, item.subscribers);
      });
    }
  }

  showAddForm() {
    const modal = document.createElement("div");
    modal.className = "form-modal";
    modal.innerHTML = `
      <div class="form-content">
        <h2>Новая карта</h2>
        <select id="newType">
          <option value="GameCard">Игровой</option>
          <option value="EntertainmentCard">Развлекательный</option>
          <option value="EducationalCard">Познавательный</option>
        </select>
        <input type="text" id="newName" placeholder="Имя блогера">
        <textarea id="newDesc" placeholder="Описание"></textarea>
        <input type="number" id="newSubs" placeholder="Подписчики (млн)">
        <input type="text" id="newImg" placeholder="URL картинки (например, images/new.jpg)">
        <input type="text" id="newSpec" placeholder="Спец. поле (Игра/Частота/Тема)">
        <div style="display:flex; gap:10px; margin-top:10px;">
          <button id="confirmAdd" class="btn-add" style="flex:1">Создать</button>
          <button id="cancelAdd" style="flex:1; background:#666; color:white">Отмена</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("cancelAdd").onclick = () => modal.remove();

    document.getElementById("confirmAdd").onclick = () => {
      const type = document.getElementById("newType").value;
      const name = document.getElementById("newName").value;
      const desc = document.getElementById("newDesc").value;
      const subs = Number(document.getElementById("newSubs").value);
      const img = document.getElementById("newImg").value || "images/placeholder.jpg";
      const spec = document.getElementById("newSpec").value;
      const id = Date.now();

      let newCard;
      if (type === "GameCard")
        newCard = new GameCard(id, name, desc, img, subs, spec);
      else if (type === "EntertainmentCard")
        newCard = new EntertainmentCard(id, name, desc, img, subs, spec);
      else
        newCard = new EducationalCard(id, name, desc, img, subs, spec);

      this.#cards.push(newCard);
      this.saveToStorage();
      this.renderSite();
      modal.remove();
    };
  }
}

const app = new App();