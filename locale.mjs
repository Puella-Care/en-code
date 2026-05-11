// this file belongs to /lib/ internally, and to `en-code` repo externally
// normally for l10n there should be a plain storage of template strings like `アクセルコンボを{{%n}}回発動` or whatever
// if templates somehow become less of maintenence burden and adequately flexible, this file might be abandoned
// right now it's not the case and it's too far from being the case to even consider

export const getMissionDescription = (mission, { charaList }) => {
  // yes, to be pedantically DRY, it should be new RegExp(`^(?<missionType>${Object.keys(tlMap).map(RegExp.escape).join('|')})(?<missionValue>.*)$`)
  // no, this is still preferable, because mission set is constant
  const { missionType, missionValue } = /^(?<missionType>ACTION_|CLEAR|COMBO_ACCELE_|COMBO_BLAST_|COMBO_CHARGE_|COUNT_CONNECT_|COUNT_MAGIA_|HP_|MEMBER_CHARA_|NOT_CONTINUE|NOT_DEAD|ONLY_DAMAGE_ATTRIBUTE_|ONLY_MEMBER_COUNT_|WAVE_)(?<missionValue>.*)$/.exec(mission)?.groups ?? {};
  const attributeMap = {
    FIRE: '火属性',
    WATER: '水属性',
    TIMBER: '木属性',
    LIGHT: '光属性',
    DARK: '闇属性',
    VOID: '無属性',
  };
  return {
    ACTION_: $ => `${$}ターン以内クリア`,
    CLEAR: () => 'クリア',
    COMBO_ACCELE_: $ => `アクセルコンボを${$}回発動`,
    COMBO_BLAST_: $ => `ブラストコンボを${$}回発動`,
    COMBO_CHARGE_: $ => `チャージコンボを${$}回発動`,
    COUNT_CONNECT_: $ => `コネクトを${$}回発動`,
    COUNT_MAGIA_: $ => `マギアを${$}回発動`,
    HP_: $ => `合計残HPが${$}％以上でクリア`,
    MEMBER_CHARA_: $ => `${charaList.find(({ id }) => id === ($ | 0)).name}を含めてクリア`,
    NOT_CONTINUE: () => 'コンティニュー無しでクリア',
    NOT_DEAD: () => '一人も倒れずにクリア',
    ONLY_DAMAGE_ATTRIBUTE_: $ => `${attributeMap[$]}のダメージだけでクリア`,
    ONLY_MEMBER_COUNT_: $ => `${$}人以下のチームでクリア`,
    WAVE_: $ => `${$}Wave内にクリア`,
  }[missionType]?.(missionValue) ?? mission;
};
