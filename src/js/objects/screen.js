const screen = {
    userProfile: document.querySelector('.profile-data'),
    renderUser(user) {
        this.userProfile.innerHTML = `<div class="info">
                            <img src="${user.avatarUrl}" alt="Foto de perfil do Usuário"/>
                            <div> 
                                <h1>${user.name ?? 'Não possui nome cadastrado 🥹'}</h1>
                                <p>${user.bio ?? 'Não possui bio cadastrada 🥹'}</p>
                                <p>👥 Seguidores: ${user.followers} | Seguindo: ${user.following}</p>
                            <div/>
                        <div/>`

        let repositoriesItens = ''
        user.repositories.forEach(repo => repositoriesItens += 
                                                    `<li>
                                                        <a href="${repo.html_url}" target="blank">${repo.name}</a>
                                                        <p>🍴 Forks: ${repo.forks_count} | ⭐ Estrelas: ${repo.stargazers_count} | 👀 Vizualizações ${repo.watchers_count} | 🛠️ Linguagem ${repo.language ?? 'N/A'}</p>
                                                    </li>`)

        if (user.repositories.length > 0) {
            this.userProfile.innerHTML += `<div class="repositories section">
                                            <h2>Repositórios</h2>
                                            <ul>${repositoriesItens}</ul>
                                        </div>`
        }

        let eventsItems = ''
        user.events.forEach(event => {
            if (event.type === 'PushEvent') {
                const message = event.playload.commits?.[0]?.message ?? 'Sem mensagem de commit';
                eventsItems += `<li>📦 ${event.repo.name} - ${message}</li>`
            } else if (event.type === 'CreateEvent') {
                eventsItems += `<li>📁 ${event.repo.name} - Sem mensagem de commit</li>`
            }
        })

        if (user.events.length > 0) {
            this.userProfile.innerHTML += `<div class="events section">
                                            <h2>Últimos Eventos</h2>
                                            <ul>${eventsItems}</ul>
                                        </div>`
        }
    },
    renderNotFound() {
        this.userProfile.innerHTML = "<h3>Usuário não encontrado!</h3>"
    }
}

export { screen }