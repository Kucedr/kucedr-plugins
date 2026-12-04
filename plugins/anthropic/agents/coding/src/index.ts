import { acpAgent } from '../../../../../../kucedr/src/main/coding/host/acp';

export default acpAgent({
	name: 'Claude Agent',
	command: 'claude-agent-acp',
	args: [],
	install: 'npm install -g @agentclientprotocol/claude-agent-acp',
});
