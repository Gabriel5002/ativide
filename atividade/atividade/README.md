1. Estratégia escolhida

A estratégia escolhida foi WebSocket.

2. Por que ela é adequada

WebSocket permite comunicação em tempo real, permitindo que mensagens enviadas por um usuário apareçam imediatamente para todos os usuários conectados.

Isso é ideal para sistemas de chat, pois não é necessário ficar consultando o servidor repetidamente.

3. Diferença entre as três abordagens

HTTP Polling

Cliente consulta o servidor periodicamente.

Exemplo: a cada 5 segundos.

Long Polling

Cliente faz requisição e o servidor mantém aberta até haver atualização.

WebSocket

Conexão persistente.

Comunicação bidirecional em tempo real.

4. Vantagens e desvantagens
Vantagens

Comunicação instantânea

Baixo atraso

Mais eficiente para aplicações em tempo real

Desvantagens

Implementação mais complexa que HTTP simples

Requer gerenciamento de conexões

5. Quando não usar WebSocket

Não é recomendado quando:

Atualizações são raras

Aplicações simples

Sistemas que não exigem tempo real