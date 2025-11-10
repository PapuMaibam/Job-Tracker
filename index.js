document.querySelectorAll('.add-card').forEach(button => {
  button.addEventListener('click', () => {
    const column = button.closest('.column');

    // Check if a form already exists
    if (column.querySelector('.add-form')) return;

    // Create form
    const form = document.createElement('div');
    form.className = 'add-form';
    form.innerHTML = `
      <input type="text" placeholder="Job Title" class="job-title" required>
      <input type="text" placeholder="Company Name" class="company-name" required>
      <select class="job-status">
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      <div class="form-buttons">
        <button class="save-btn">Save</button>
        <button class="cancel-btn">Cancel</button>
      </div>
    `;
    
    // Insert form before add-card button
    column.insertBefore(form, button);

    // Handle Save
    form.querySelector('.save-btn').addEventListener('click', () => {
      const title = form.querySelector('.job-title').value.trim();
      const company = form.querySelector('.company-name').value.trim();
      const status = form.querySelector('.job-status').value;

      if (title && company) {
        const newCard = document.createElement('div');
        newCard.className = 'card';
        let color = '#0079bf';
        if (status === 'Offer') color = '#5aac44';
        else if (status === 'Rejected') color = '#eb5a46';
        else if (status === 'Interview') color = '#ff9f1a';

        newCard.innerHTML = `
          <strong>${title}</strong>
          <p>${company}</p>
          <div class="status" style="color:${color}">${status}</div>
        `;
        column.insertBefore(newCard, button);
        form.remove(); // remove form after save
      } else {
        alert('Please fill all fields.');
      }
    });

    // Handle Cancel
    form.querySelector('.cancel-btn').addEventListener('click', () => {
      form.remove();
    });
  });
});

