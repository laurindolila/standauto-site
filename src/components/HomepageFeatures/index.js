import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

// Funcionalidades principais mostradas na página inicial
const FeatureList = [
  {
    title: 'Gestão completa do stock',
    icon: '🚗',
    description: (
      <>
        Registe, consulte, edite e elimine viaturas em segundos. Cada carro
        guarda matrícula, marca, modelo, ano, preço e estado.
      </>
    ),
  },
  {
    title: 'Pesquisa rápida',
    icon: '🔎',
    description: (
      <>
        Encontre qualquer viatura pela matrícula, marca ou modelo, sem se
        preocupar com maiúsculas ou minúsculas.
      </>
    ),
  },
  {
    title: 'Vendas sem erros',
    icon: '💶',
    description: (
      <>
        Registe vendas com confirmação, impeça vendas repetidas e confie na
        validação automática de todos os dados introduzidos.
      </>
    ),
  },
];

function Feature({icon, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <span className={styles.featureIcon} role="img" aria-label={title}>
          {icon}
        </span>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}