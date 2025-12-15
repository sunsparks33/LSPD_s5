document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("crime-report-form");
    const reportsContainer = document.getElementById("reports-container");
    // 🔗 رابط الـ Webhook المحدث
    const webhookUrl = "https://discord.com/api/webhooks/1335388422411387013/lkft2G3uDYdaGKZ6voko-fEKBxvUxBZDW1rpKwSskD1FtGrdTtD0uSDi1cB3XbxIsh8N";

    // =========================================================
    // 🚀 ** ميزة تحديد الـ Label السابق عند التركيز (Focus) باستخدام JavaScript **
    // =========================================================
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            const label = this.previousElementSibling;
            if (label && label.tagName === 'LABEL') {
                label.classList.add('focused-label');
            }
        });
        input.addEventListener('blur', function() {
            const label = this.previousElementSibling;
            if (label && label.tagName === 'LABEL') {
                label.classList.remove('focused-label');
            }
        });
    });

    // =========================================================
    // 📝 ** وظيفة إرسال التقرير عبر Webhook إلى Discord (تنسيق الصورة الثانية) **
    // =========================================================
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        // جمع البيانات
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        const crimeTimeLocal = new Date(data.crimeTime).toLocaleString();
        
        // ** 🚀 إعادة بناء حقل الوصف (Description) ليتطابق مع الشكل المطلوب **
        const descriptionContent = `
            **Name**:\n\`\`\`${data.reporterName || 'N/A'}\`\`\`
            **Rank(s)**:\n\`\`\`${data.ranks || 'N/A'}\`\`\`
            **Name of Victim**:\n\`\`\`${data['name-of-victim'] || 'N/A'}\`\`\`
            **Phone Number**:\n\`\`\`${data.Num_Phone || 'N/A'}\`\`\`
            **Victim Description**:\n\`\`\`${data['Victim Description'] || 'N/A'}\`\`\`
            ${data.victimImageUrl ? `**Victim Photo Link**:\n\`\`\`${data.victimImageUrl}\`\`\`` : ''}
            **Suspect Name**:\n\`\`\`${data['suspect-name'] || 'N/A'}\`\`\`
            **Crime**:\n\`\`\`${data.crime || 'N/A'}\`\`\`
            **Crime Description**:\n\`\`\`${data.crimeDescription || 'N/A'}\`\`\`
            ${data.crimeImageUrl ? `**Crime Evidence Link**:\n\`\`\`${data.crimeImageUrl}\`\`\`` : ''}
            **Punishment**:\n\`\`\`${data.Punishement || 'N/A'}\`\`\`
            **Date & Time**:\n\`\`\`${crimeTimeLocal}\`\`\`
            **Made By**: redaaa 🐱‍💻 
        `;

        // تحديد الصورة الرئيسية للـ Embed
        const imageUrl = data.crimeImageUrl || data.victimImageUrl || '';

        const embedPayload = {
            content: "<@&1447322322745692160> **New Crime Report Submitted** 🚨",
            embeds: [
                {
                    title: "**Crime Report Information** 🚔",
                    description: descriptionContent, // استخدام الوصف الجديد
                    color: 16711680 , // Red color for the report
                    // ❌ إزالة خاصية fields
                    image: imageUrl ? { url: imageUrl } : undefined,
                    footer: {
                        text: "RCPD Crime Reporting System",
                        icon_url: "https://cdn.discordapp.com/attachments/1208340604212482048/1320510123319496734/redlogo.png?ex=6769dc63&is=67688ae3&hm=5a9d35419c59c7f8b883bf728a0d84b37f65c522fb7e4f18f711a7990f109d27&",
                    },
                    timestamp: new Date().toISOString(),
                }
            ],
        };

        // Send the embed to Discord
        try {
            const response = await fetch(webhookUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(embedPayload),
            });

            if (response.ok) {
                alert("Report Was Succesfully Sent. ✔");
            } else {
                alert("Failed to send the report. ❌ Check the Discord Webhook logs for specific errors."); 
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred while sending the report. ⚠️");
        }

        // Local Display (يستخدم نفس منطق الـ Webhook تقريباً)
        const reportDiv = document.createElement("div");
        reportDiv.classList.add("report");
        reportDiv.innerHTML = `
            <h3>Reported by: ${data.reporterName}</h3>
            <p><strong>Rank(s):</strong> ${data.ranks}</p>
            <p><strong>Phone Number:</strong> ${data.Num_Phone}</p>
            <p><strong>Suspect:</strong> ${data['suspect-name']}</p>
            <p><strong>Crime:</strong> ${data.crime}</p>
            <p><strong>Description:</strong> ${data.crimeDescription}</p>
            ${data.crimeImageUrl ? `<p><strong>Crime Evidence:</strong> <img src="${data.crimeImageUrl}" style="max-width: 100%; display: block; margin-top: 5px;"></p>` : ''}
            <p><strong>Victim:</strong> ${data['name-of-victim']}</p>
            <p><strong>Victim Description:</strong> ${data['Victim Description']}</p>
            ${data.victimImageUrl ? `<p><strong>Victim Photo:</strong> <img src="${data.victimImageUrl}" style="max-width: 100%; display: block; margin-top: 5px;"></p>` : ''}
            <p><strong>Punishment:</strong> ${data.Punishement}</p>
            <p><strong>Date & Time:</strong> ${crimeTimeLocal}</p>
        `;
        reportsContainer.prepend(reportDiv);

        form.reset();
    });
});
