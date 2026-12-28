import { motion } from "framer-motion";

const VictorProfile = (duration) => ({
	initial: { opacity: 0, scale: 0 },
	animate: {
		opacity: 1,
		scale: 1,
		transition: {
			duration: duration,
		},
	},
});

const VictorDescription = (duration, Delay) => ({
	initial: { x: -40, opacity: 0 },
	animate: {
		x: 0,
		opacity: 1,
		transition: {
			duration: duration,
			delay: Delay,
		},
	},
});
const VictorWork = (duration, Delay) => ({
	initial: { x: 40, opacity: 0 },
	animate: {
		x: 0,
		opacity: 1,
		transition: {
			duration: duration,
			delay: Delay,
		},
	},
});

export function Me() {
	return (
		<div className="h-auto py-10 gap-10 flex flex-col justify-center border-b border-neutral-800">
			<div className="w-full flex justify-center h-2/5 ">
				<motion.img
					variants={VictorProfile(1)}
					initial="initial"
					animate="animate"
					src="./me.png"
					alt="VictorPicture"
					className="w-2/3 h-auto
					max-w-[400px]"
				/>
			</div>
			<div className="flex flex-col justify-center items-center h-1/3 w-screen text-center">
				<h1 className="text-5xl text-white font-extralight">João Victor</h1>
				<motion.h2
					variants={VictorWork(1.2, 0.5)}
					initial="initial"
					animate="animate"
					className="text-xl font-semibold text-transparent bg-gradient-to-r from-pink-500 to-purple-800 bg-clip-text inline-block"
				>
				FullStack Developer
				</motion.h2>
				<motion.p
					variants={VictorDescription(1.2, 1)}
					initial="initial"
					animate="animate"
					className="w-11/12  sm:w-screen block px-2  text-justify  text-zinc-200
				max-w-[600px]"
				>
					Olá, muito prazer! Sou João Victor.
					<br />
					Desenvolvedor em transição da área de Infraestrutura de TI para Engenharia de Software (Full-Stack / Back-end). Atuo no suporte e gestão de ambientes corporativos, o que me deu uma visão prática de redes, firewalls, containers e disponibilidade — bagagem que hoje aplico no desenvolvimento de sistemas resilientes.<br/>
					Trabalho com TypeScript, Node.js, NestJS, React, Tailwind CSS, PostgreSQL e MongoDB, e venho aprofundando meus estudos em arquitetura de software, padrões 	de projeto, Docker, Kubernetes (Minikube), Terraform e AWS.<br/>
					Um dos meus projetos em destaque é o POB-Sync, um sincronizador offline-first voltado a operações offshore com rede intermitente, onde aplico MongoDB Change Streams, BullMQ/Redis, Circuit Breaker e infraestrutura como código. Estou em busca da minha primeira oportunidade como estagiário ou desenvolvedor júnior para contribuir com código limpo, resolução de problemas e aprendizado contínuo.
				</motion.p>
			</div>
		</div>
	);
}
