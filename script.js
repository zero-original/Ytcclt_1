document.addEventListener('DOMContentLoaded', () => {
    const viewsInput = document.getElementById('views');
    const videoTypeRadios = document.querySelectorAll('input[name="video-type"]');
    const topicSelect = document.getElementById('topic');
    const topicGroup = document.getElementById('topic-group');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultText = document.getElementById('result-text');

    const RPM_RATES = {
        long: {
            high: 13000, // 높은 RPM (금융, 테크 등)
            avg: 4500,   // 평균 RPM
            low: 2500    // 낮은 RPM (엔터테인먼트 등)
        },
        shorts: 75 // 쇼츠 RPM (평균 약 60원 ~ 90원)
    };

    // 영상 종류에 따라 주제 선택 활성화/비활성화
    videoTypeRadios.forEach(radio => {
        radio.addEventListener('change', (event) => {
            if (event.target.value === 'shorts') {
                topicGroup.style.display = 'none';
            } else {
                topicGroup.style.display = 'block';
            }
        });
    });

    calculateBtn.addEventListener('click', () => {
        const views = parseInt(viewsInput.value);
        const videoType = document.querySelector('input[name="video-type"]:checked').value;

        if (isNaN(views) || views <= 0) {
            resultText.textContent = '올바른 조회수를 입력해주세요.';
            return;
        }

        let rpm = 0;
        if (videoType === 'long') {
            const topic = topicSelect.value;
            rpm = RPM_RATES.long[topic];
        } else {
            rpm = RPM_RATES.shorts;
        }

        const estimatedRevenue = (views / 1000) * rpm;
        resultText.textContent = `약 ${Math.round(estimatedRevenue).toLocaleString('ko-KR')} 원`;
    });
});
