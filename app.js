function openSection(section) {

  let content = document.getElementById("content");

  switch(section) {

    case "movies":
      content.innerHTML = "🎬 قسم الأفلام - سيتم إضافة مصادر أفلام مجانية مرخصة قريبًا";
      break;

    case "series":
      content.innerHTML = "📺 قسم المسلسلات - محتوى مجاني قانوني فقط";
      break;

    case "kids":
      content.innerHTML = `
        👧 مكتبة نور وشموخ<br><br>
        🎮 ألعاب تعليمية<br>
        🧠 ألعاب ذكاء<br>
        🎨 تلوين<br>
        🔤 تعليم الحروف<br>
        🔢 تعليم الأرقام
      `;
      break;

    case "games":
      content.innerHTML = `
        🎮 ألعاب مجانية:<br><br>
        - ألعاب ألغاز<br>
        - ألعاب ذاكرة<br>
        - ألعاب سباق<br>
        - ألعاب ذكاء
      `;
      break;

    case "education":
      content.innerHTML = "📚 محتوى تعليمي قريبًا (رياضيات، لغات، علوم)";
      break;

    case "music":
      content.innerHTML = "🎵 تشغيل موسيقى مجانية وقنوات راديو";
      break;

    case "radio":
      content.innerHTML = "📻 محطات راديو عالمية وعربية";
      break;

    case "tools":
      content.innerHTML = "⚙️ أدوات: متصفح - طقس - آلة حاسبة - روابط مفيدة";
      break;
  }
}
