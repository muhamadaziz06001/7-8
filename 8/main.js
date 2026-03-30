 let intervalId;

    function startTimer() {
      const input = document.getElementById("secondsInput").value;
      const result = document.getElementById("result");

      if (!/^\d+$/.test(input) || Number(input) <= 0) {
        result.textContent = "Введите корректное положительное число!";
        return;
      }

      let seconds = Number(input);

      clearInterval(intervalId);

      result.textContent = seconds;

      intervalId = setInterval(() => {
        seconds--;
        result.textContent = seconds;

        if (seconds <= 0) {
          clearInterval(intervalId);

          setTimeout(() => {
            result.textContent = "Время вышло!";
          }, 1000);
        }
      }, 1000);
    }