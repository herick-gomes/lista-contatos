import LanguageSelector from '../LanguageSelector'
import { useLanguage } from '../../i18n'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { RootReducer } from '../../store'

import * as S from './styles'

const BarraLateral = () => {
    const { t } = useLanguage()
    const contatos = useSelector(
        (state: RootReducer) => state.contatos.itens
    )


    return (
        <S.Aside>
            <S.Brand to="/">
                <S.BrandMark>CM</S.BrandMark>

                <S.BrandText>
                    <strong>Contact Manager</strong>
                    <span>{t("Personal workspace")}</span>
                </S.BrandText>
            </S.Brand>
            <LanguageSelector />

            <S.Navigation>
                <S.NavLabel>{t("Workspace")}</S.NavLabel>

                <S.NavItem $active>
                    <S.NavIcon>⌂</S.NavIcon>

                    <span>{t("All contacts")}</span>

                    <S.NavCount>{contatos.length}</S.NavCount>
                </S.NavItem>
            </S.Navigation>

            <S.Overview>
                <S.OverviewLabel>{t("Overview")}</S.OverviewLabel>

                <S.OverviewNumber>{contatos.length}</S.OverviewNumber>

                <S.OverviewText>
                    {t(contatos.length === 1 ? 'contact safely stored on this device' : 'contacts safely stored on this device')}
                </S.OverviewText>
            </S.Overview>

            <Link to="/novo">
                <S.BotaoNovo type="button">
                    <S.PlusIcon>+</S.PlusIcon>
                    {t("Add new contact")}
                </S.BotaoNovo>
            </Link>

            <S.FooterNote>
                <S.StatusDot />
                {t("Local data protection")}
            </S.FooterNote>
        </S.Aside>
    )
}

export default BarraLateral