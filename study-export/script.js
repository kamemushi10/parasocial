// Define study
const study = lab.util.fromObject({
  "title": "root",
  "type": "lab.flow.Sequence",
  "parameters": {},
  "plugins": [
    {
      "type": "lab.plugins.Metadata",
      "path": undefined
    }
  ],
  "metadata": {
    "title": "",
    "description": "",
    "repository": "",
    "contributors": ""
  },
  "files": {},
  "responses": {},
  "content": [
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "【実験・調査へのご協力のお願い】",
          "content": "「オンラインニュースの閲覧と国際意識に関する調査」\n本日は本実験・調査にご協力いただき、誠にありがとうございます。参加される前に、以下の内容をよくお読みください。"
        },
        {
          "required": true,
          "type": "text",
          "title": "1. 実験責任者と参加の任意性",
          "content": "本実験・調査の実施責任者は、慶應義塾大学文学部李ゼミの北村唯華です。本実験・調査への参加はあなたの自由意志（任意）によるものです。"
        },
        {
          "required": true,
          "type": "text",
          "title": "2. 本実験・調査の目的",
          "content": "インターネット上のニュース記事の受け止め方や、国際社会・海外文化に対する普段の意識について調べることが本実験・調査の目的です。"
        },
        {
          "required": true,
          "type": "text",
          "title": "3. 本実験・調査の手続きと所要時間",
          "content": "本実験では、パソコンやスマートフォンの画面に表示されるいくつかのニュース記事をお読みいただいた後、記事の感想や海外諸国・国際文化に関するアンケートにご回答いただきます。この実験・調査の所要時間は約10〜15分程度です。"
        },
        {
          "required": true,
          "type": "text",
          "title": "4. 潜在的なリスク・苦痛など",
          "content": "実験による多少の疲労を除き、潜在的なリスクや苦痛はありません。また、回答の途中で気分が悪くなったり、回答したくないと感じたりした場合は、いつ、いかなる理由でも、ブラウザを閉じることで自由に実験・調査を中止していただけます（中止によってあなたが不利益を被ることは一切ありません）。"
        },
        {
          "required": true,
          "type": "text",
          "title": "5. 参加による利益",
          "content": "あなたが本実験・調査に参加することで、メディアの受け止め方や人々の社会・文化に対する認知・感情についての研究の発展に繋がります。"
        },
        {
          "required": true,
          "type": "text",
          "title": "6. 匿名性の確保",
          "content": "本実験・調査によって得られた情報は、法律による開示請求を除き、匿名性が維持されます。匿名性は実験参加者番号の付与および統計的解析によって保たれ、収集されたデータから個人が特定できる情報が公表されることは決してありません。また、二次分析などのため個人を特定できない形でデータを公開する場合や、統計的に処理されたデータを卒業論文として公表する場合があります。"
        },
        {
          "required": true,
          "type": "text",
          "title": "7. 実験・調査実施者への問い合わせ",
          "content": "本実験・調査に対して質問がある場合は、以下の実施責任者までお問い合わせください。\n実施責任者：慶應義塾大学文学部 李ゼミ 北村唯華\n連絡先：hunny.pooh.192683@gmail.com"
        },
        {
          "required": true,
          "type": "checkbox",
          "label": "実験・調査への参加に同意いただけますか。同意いただける方はチェックをお願いします。同意いただけない方は，ESCを押した後，ウィンドウを閉じてください。",
          "options": [
            {
              "coding": "informedConsent",
              "label": "上記の説明をよく読み，理解した上で，実験・調査への参加に同意します。"
            }
          ],
          "name": "esc"
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "informedConsent"
    },
    {
      "type": "lab.canvas.Screen",
      "content": [
        {
          "type": "i-text",
          "left": 0,
          "top": 0,
          "angle": 0,
          "width": 669.48,
          "height": 68.34,
          "stroke": null,
          "strokeWidth": 1,
          "fill": "black",
          "text": "準備ができたら、スタートボタンを押してください。\n実験がはじまります。",
          "fontStyle": "normal",
          "fontWeight": "normal",
          "fontSize": "28",
          "fontFamily": "sans-serif",
          "lineHeight": 1.16,
          "textAlign": "center"
        },
        {
          "type": "circle",
          "left": 0,
          "top": 150,
          "angle": 0,
          "width": 131.97,
          "height": 131.97,
          "stroke": "#000000",
          "strokeWidth": 1,
          "fill": "#f5ec00"
        },
        {
          "type": "i-text",
          "left": 0,
          "top": 150,
          "angle": 0,
          "width": 104,
          "height": 29.38,
          "stroke": null,
          "strokeWidth": 1,
          "fill": "black",
          "text": "スタート",
          "fontStyle": "normal",
          "fontWeight": "bold",
          "fontSize": "26",
          "fontFamily": "sans-serif",
          "lineHeight": 1.16,
          "textAlign": "center"
        },
        {
          "type": "aoi",
          "left": 0,
          "top": 150,
          "angle": 0,
          "width": 92,
          "height": 92,
          "stroke": null,
          "strokeWidth": 1,
          "fill": "rgba(0, 0, 0, 0.2)",
          "label": "startBtn"
        }
      ],
      "viewport": [
        800,
        600
      ],
      "files": {},
      "responses": {
        "click @startBtn": "startBtn"
      },
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
const digits = 10;
const participantID = this.random.range(10**digits, 10**(digits+1));
this.state.participantID = participantID;
}
      },
      "title": "Start"
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Sequence1",
      "skip": "${this.state.participantID % 4 !== 0}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "次のページより、海外諸国に対するあなたご自身の普段の意識やお考えについてお伺いします。\n質問は全15問です。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. あなたは、韓国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかというと親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. あなたは、韓国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. 現在の日韓関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. あなたは、今後の日本と韓国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "4."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。",
              "title": "国際意識に関する質問"
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. あなたは、アメリカに対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "5."
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. あなたは、アメリカに対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "6."
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. 現在の日米関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": true,
              "type": "radio",
              "label": "8. あなたは、今後の日本とアメリカの関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "8."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "9. あなたは、中国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "9."
            },
            {
              "required": true,
              "type": "radio",
              "label": "10. あなたは中国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "10."
            },
            {
              "required": true,
              "type": "radio",
              "label": "11. 現在の日中関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "11."
            },
            {
              "required": true,
              "type": "radio",
              "label": "12. あなたは、今後の日本と中国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "12."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn3"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際ニュース",
              "content": "次のページより、海外諸国に関するニュース記事を3本お読みいただきます。\n3本の記事をすべてお読みいただいた後、簡単な質問（各3問）にご回答をお願いいたします。\n記事の内容はよく読みながらお進みください。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsStart"
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsSequence",
          "shuffle": true,
          "content": [
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set1",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": 449.54,
                      "height": 636.12,
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"usa.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.17,
                      "height": 89.17,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 57.84,
                      "height": 57.84,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "usa.jpg": "embedded\u002F5edd36f99fe71dc63a985084cb170dcfbf67bb6a154930e5299b3a95874acea5.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. アメリカの中間選挙",
                          "coding": "1"
                        },
                        {
                          "label": "2. 国際的なスポーツ大会の開催",
                          "coding": "2"
                        },
                        {
                          "label": "3. 生成AI開発企業の株式上場",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常のネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set2",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"china.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 60.29,
                      "height": 60.29,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "china.jpg": "embedded\u002F2763f9db146e5827b989162737e8ed5f773c5a14c75e9bf74a37b246fa8b2d0c.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 宇宙開発・宇宙飛行士",
                          "coding": "1"
                        },
                        {
                          "label": "2. モーターショーの開幕",
                          "coding": "2"
                        },
                        {
                          "label": "3. 不正アクセスによる情報流出",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set3",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 59.45,
                      "height": 59.45,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    },
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"event.jpg\"] }"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "event.jpg": "embedded\u002F77e1bbe7e73fff7fa1fb27d523ddfd7e676de2566e5230713f4378bc847c08f0.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 日韓交流イベントの開催",
                          "coding": "1"
                        },
                        {
                          "label": "2. 韓国における日本製品不買の動き",
                          "coding": "2"
                        },
                        {
                          "label": "3. タクシーの不当な料金請求",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3situmonn"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Sequence2",
      "skip": "${this.state.participantID % 4 !== 1}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "次のページより、海外諸国に対するあなたご自身の普段の意識やお考えについてお伺いします。\n質問は全15問です。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問①",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. あなたは、韓国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかというと親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. あなたは、韓国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. 現在の日韓関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. あなたは、今後の日本と韓国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. あなたは、韓国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "5."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。",
              "title": "国際意識に関する質問②"
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. あなたは、アメリカに対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "6."
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. あなたは、アメリカに対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": true,
              "type": "radio",
              "label": "8. 現在の日米関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "8."
            },
            {
              "required": true,
              "type": "radio",
              "label": "9. あなたは、今後の日本とアメリカの関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "9."
            },
            {
              "required": true,
              "type": "radio",
              "label": "10. あなたは、アメリカへ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "10."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問③",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "11. あなたは、中国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "11."
            },
            {
              "required": true,
              "type": "radio",
              "label": "12. あなたは中国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "12."
            },
            {
              "required": true,
              "type": "radio",
              "label": "13. 現在の日中関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "13."
            },
            {
              "required": true,
              "type": "radio",
              "label": "14. あなたは、今後の日本と中国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "14."
            },
            {
              "required": true,
              "type": "radio",
              "label": "15. あなたは、中国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5.　行きたくない",
                  "coding": "5"
                }
              ],
              "name": "15."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn3"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際ニュース",
              "content": "次のページより、海外諸国に関するニュース記事を3本お読みいただきます。\n3本の記事をすべてお読みいただいた後、簡単な質問（各3問）にご回答をお願いいたします。\n記事の内容はよく読みながらお進みください。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsStart"
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsSequence",
          "shuffle": true,
          "content": [
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set1",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": 449.54,
                      "height": 636.12,
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"usa.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.17,
                      "height": 89.17,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 57.84,
                      "height": 57.84,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "usa.jpg": "embedded\u002F5edd36f99fe71dc63a985084cb170dcfbf67bb6a154930e5299b3a95874acea5.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. アメリカの中間選挙",
                          "coding": "1"
                        },
                        {
                          "label": "2. 国際的なスポーツ大会の開催",
                          "coding": "2"
                        },
                        {
                          "label": "3. 生成AI開発企業の株式上場",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常のネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set2",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"china.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 60.29,
                      "height": 60.29,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "china.jpg": "embedded\u002F2763f9db146e5827b989162737e8ed5f773c5a14c75e9bf74a37b246fa8b2d0c.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 宇宙開発・宇宙飛行士",
                          "coding": "1"
                        },
                        {
                          "label": "2. モーターショーの開幕",
                          "coding": "2"
                        },
                        {
                          "label": "3. 不正アクセスによる情報流出",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set3",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 59.45,
                      "height": 59.45,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "nextt"
                    },
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"fubai.jpg\"] }"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "event.jpg": "embedded\u002F3fc189d7ae15acc7ce4bbd66ad33761323074f39603b2847e37bdd240772ff69.jpg",
                    "fubai.jpg": "embedded\u002F6f6d0b1537fdce9537ffddd7d1156ea6a9d829e9dc6839fb52b9b9c0cb455be0.jpg"
                  },
                  "responses": {
                    "click @nextt": "nextt"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 日韓交流イベントの開催",
                          "coding": "1"
                        },
                        {
                          "label": "2. 韓国における日本製品不買の動き",
                          "coding": "2"
                        },
                        {
                          "label": "3. タクシーの不当な料金請求",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3situmonn"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Sequence3",
      "skip": "${this.state.participantID % 4 !== 2}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際ニュース",
              "content": "次のページより、海外諸国に関するニュース記事を3本お読みいただきます。\n3本の記事をすべてお読みいただいた後、簡単な質問（各3問）にご回答をお願いいたします。\n記事の内容はよく読みながらお進みください。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsStart"
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsSequence",
          "shuffle": true,
          "content": [
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set1",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": 449.54,
                      "height": 636.12,
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"usa.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.17,
                      "height": 89.17,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 57.84,
                      "height": 57.84,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "usa.jpg": "embedded\u002F5edd36f99fe71dc63a985084cb170dcfbf67bb6a154930e5299b3a95874acea5.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. アメリカの中間選挙",
                          "coding": "1"
                        },
                        {
                          "label": "2. 国際的なスポーツ大会の開催",
                          "coding": "2"
                        },
                        {
                          "label": "3. 生成AI開発企業の株式上場",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常のネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set2",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"china.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 60.29,
                      "height": 60.29,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "china.jpg": "embedded\u002F2763f9db146e5827b989162737e8ed5f773c5a14c75e9bf74a37b246fa8b2d0c.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 宇宙開発・宇宙飛行士",
                          "coding": "1"
                        },
                        {
                          "label": "2. モーターショーの開幕",
                          "coding": "2"
                        },
                        {
                          "label": "3. 不正アクセスによる情報流出",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set3",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 59.45,
                      "height": 59.45,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "nexttt"
                    },
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"event.jpg\"] }"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "event.jpg": "embedded\u002F77e1bbe7e73fff7fa1fb27d523ddfd7e676de2566e5230713f4378bc847c08f0.jpg"
                  },
                  "responses": {
                    "click @nexttt": "nexttt"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 日韓交流イベントの開催",
                          "coding": "1"
                        },
                        {
                          "label": "2. 韓国における日本製品不買の動き",
                          "coding": "2"
                        },
                        {
                          "label": "3. タクシーの不当な料金請求",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3situmonn"
                }
              ]
            }
          ]
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "次のページより、海外諸国に対するあなたご自身の普段の意識やお考えについてお伺いします。\n質問は全15問です。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問①",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. あなたは、韓国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかというと親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. あなたは、韓国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. 現在の日韓関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. あなたは、今後の日本と韓国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. あなたは、韓国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "5."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。",
              "title": "国際意識に関する質問②"
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. あなたは、アメリカに対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "6."
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. あなたは、アメリカに対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": true,
              "type": "radio",
              "label": "8. 現在の日米関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "8."
            },
            {
              "required": true,
              "type": "radio",
              "label": "9. あなたは、今後の日本とアメリカの関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "9."
            },
            {
              "required": true,
              "type": "radio",
              "label": "10. あなたは、アメリカへ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "10."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問③",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "11. あなたは、中国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "11."
            },
            {
              "required": true,
              "type": "radio",
              "label": "12. あなたは中国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "12."
            },
            {
              "required": true,
              "type": "radio",
              "label": "13. 現在の日中関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "13."
            },
            {
              "required": true,
              "type": "radio",
              "label": "14. あなたは、今後の日本と中国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "14."
            },
            {
              "required": true,
              "type": "radio",
              "label": "15. あなたは、中国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5.　行きたくない",
                  "coding": "5"
                }
              ],
              "name": "15."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn3"
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Sequence4",
      "skip": "${this.state.participantID % 4 !== 3}",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際ニュース",
              "content": "次のページより、海外諸国に関するニュース記事を3本お読みいただきます。\n3本の記事をすべてお読みいただいた後、簡単な質問（各3問）にご回答をお願いいたします。\n記事の内容はよく読みながらお進みください。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsStart"
        },
        {
          "type": "lab.flow.Sequence",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "NewsSequence",
          "shuffle": true,
          "content": [
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set1",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": 449.54,
                      "height": 636.12,
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"usa.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.17,
                      "height": 89.17,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 57.84,
                      "height": 57.84,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "usa.jpg": "embedded\u002F5edd36f99fe71dc63a985084cb170dcfbf67bb6a154930e5299b3a95874acea5.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. アメリカの中間選挙",
                          "coding": "1"
                        },
                        {
                          "label": "2. 国際的なスポーツ大会の開催",
                          "coding": "2"
                        },
                        {
                          "label": "3. 生成AI開発企業の株式上場",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常のネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News1situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set2",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"china.jpg\"] }"
                    },
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 60.29,
                      "height": 60.29,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "next"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "china.jpg": "embedded\u002F2763f9db146e5827b989162737e8ed5f773c5a14c75e9bf74a37b246fa8b2d0c.jpg"
                  },
                  "responses": {
                    "click @next": "next"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 宇宙開発・宇宙飛行士",
                          "coding": "1"
                        },
                        {
                          "label": "2. モーターショーの開幕",
                          "coding": "2"
                        },
                        {
                          "label": "3. 不正アクセスによる情報流出",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News2situmonn"
                }
              ]
            },
            {
              "type": "lab.flow.Sequence",
              "files": {},
              "responses": {
                "": ""
              },
              "parameters": {},
              "messageHandlers": {},
              "title": "Set3",
              "content": [
                {
                  "type": "lab.canvas.Screen",
                  "content": [
                    {
                      "type": "circle",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 89.7,
                      "height": 89.7,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "#94e3fe"
                    },
                    {
                      "type": "i-text",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 50,
                      "height": 28.25,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "black",
                      "text": "次へ",
                      "fontStyle": "normal",
                      "fontWeight": "bold",
                      "fontSize": "25",
                      "fontFamily": "sans-serif",
                      "lineHeight": 1.16,
                      "textAlign": "center"
                    },
                    {
                      "type": "aoi",
                      "left": 300,
                      "top": 200,
                      "angle": 0,
                      "width": 59.45,
                      "height": 59.45,
                      "stroke": null,
                      "strokeWidth": 1,
                      "fill": "rgba(0, 0, 0, 0.2)",
                      "label": "nextttt"
                    },
                    {
                      "type": "image",
                      "left": 0,
                      "top": 0,
                      "angle": 0,
                      "width": "449.54",
                      "height": "636.12",
                      "stroke": null,
                      "strokeWidth": 0,
                      "fill": "black",
                      "src": "${ this.files[\"fubai.jpg\"] }"
                    }
                  ],
                  "viewport": [
                    800,
                    600
                  ],
                  "files": {
                    "event.jpg": "embedded\u002F3fc189d7ae15acc7ce4bbd66ad33761323074f39603b2847e37bdd240772ff69.jpg",
                    "fubai.jpg": "embedded\u002F6f6d0b1537fdce9537ffddd7d1156ea6a9d829e9dc6839fb52b9b9c0cb455be0.jpg"
                  },
                  "responses": {
                    "click @nextttt": "nextttt"
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3"
                },
                {
                  "type": "lab.html.Page",
                  "items": [
                    {
                      "type": "text",
                      "title": "ニュース記事",
                      "content": "ニュース記事を読み、以下の質問にお答えください。"
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "1. いま読んだニュース記事の主なテーマは何でしたか。",
                      "options": [
                        {
                          "label": "1. 日韓交流イベントの開催",
                          "coding": "1"
                        },
                        {
                          "label": "2. 韓国における日本製品不買の動き",
                          "coding": "2"
                        },
                        {
                          "label": "3. タクシーの不当な料金請求",
                          "coding": "3"
                        }
                      ],
                      "name": "1."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "2. いま読んだニュース記事の内容にどの程度関心を持ちましたか。",
                      "options": [
                        {
                          "label": "1. 非常に関心がある",
                          "coding": "1"
                        },
                        {
                          "label": "2. どちらかといえば関心がある",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. どちらかといえば関心がない",
                          "coding": "4"
                        },
                        {
                          "label": "5. 全く関心がない",
                          "coding": "5"
                        }
                      ],
                      "name": "2."
                    },
                    {
                      "required": true,
                      "type": "radio",
                      "label": "3. いま読んだニュース記事はどの程度ポジティブ、またはネガティブだと感じますか。",
                      "options": [
                        {
                          "label": "1. 非常にポジティブ",
                          "coding": "1"
                        },
                        {
                          "label": "2. ややポジティブ",
                          "coding": "2"
                        },
                        {
                          "label": "3. どちらともいえない",
                          "coding": "3"
                        },
                        {
                          "label": "4. ややネガティブ",
                          "coding": "4"
                        },
                        {
                          "label": "5. 非常にネガティブ",
                          "coding": "5"
                        }
                      ],
                      "name": "3."
                    }
                  ],
                  "scrollTop": true,
                  "submitButtonText": "次へ",
                  "submitButtonPosition": "right",
                  "files": {},
                  "responses": {
                    "": ""
                  },
                  "parameters": {},
                  "messageHandlers": {},
                  "title": "News3situmonn"
                }
              ]
            }
          ]
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問",
              "content": "次のページより、海外諸国に対するあなたご自身の普段の意識やお考えについてお伺いします。\n質問は全15問です。"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問①",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. あなたは、韓国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかというと親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. あなたは、韓国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. 現在の日韓関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. あなたは、今後の日本と韓国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. あなたは、韓国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "5."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。",
              "title": "国際意識に関する質問②"
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. あなたは、アメリカに対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "6."
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. あなたは、アメリカに対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": true,
              "type": "radio",
              "label": "8. 現在の日米関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "8."
            },
            {
              "required": true,
              "type": "radio",
              "label": "9. あなたは、今後の日本とアメリカの関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "9."
            },
            {
              "required": true,
              "type": "radio",
              "label": "10. あなたは、アメリカへ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5. 行きたくない",
                  "coding": "5"
                }
              ],
              "name": "10."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際意識に関する質問③",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "11. あなたは、中国に対して親しみを感じますか。",
              "options": [
                {
                  "label": "1. 親しみを感じる",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば親しみを感じる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば親しみを感じない",
                  "coding": "4"
                },
                {
                  "label": "5. 親しみを感じない",
                  "coding": "5"
                }
              ],
              "name": "11."
            },
            {
              "required": true,
              "type": "radio",
              "label": "12. あなたは中国に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 良い印象を持っている",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い印象を持っている",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば良くない印象を持っている",
                  "coding": "4"
                },
                {
                  "label": "5. 良くない印象を持っている",
                  "coding": "5"
                }
              ],
              "name": "12."
            },
            {
              "required": true,
              "type": "radio",
              "label": "13. 現在の日中関係についてどう思いますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "13."
            },
            {
              "required": true,
              "type": "radio",
              "label": "14. あなたは、今後の日本と中国との関係の発展は重要だと思いますか。",
              "options": [
                {
                  "label": "1. 重要である",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば重要である",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば重要ではない",
                  "coding": "4"
                },
                {
                  "label": "5. 重要ではない",
                  "coding": "5"
                }
              ],
              "name": "14."
            },
            {
              "required": true,
              "type": "radio",
              "label": "15. あなたは、中国へ行きたいと思いますか。",
              "options": [
                {
                  "label": "1. 非常に行きたい",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば行きたい",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば行きたくない",
                  "coding": "4"
                },
                {
                  "label": "5.　行きたくない",
                  "coding": "5"
                }
              ],
              "name": "15."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "situmonn3"
        }
      ]
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "統制変数",
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "次のページより、各国の指導者への印象や、普段の国際ニュースへの関心、海外との関わりについてお伺いします。",
              "title": "国際情勢・海外経験についての質問"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "統制変数0"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際情勢・海外経験についての質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. あなたは、李在明（イ・ジェミョン）大統領に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. あなたは、ドナルド・トランプ大統領に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. あなたは、習近平国家主席に対してどのような印象を持っていますか。",
              "options": [
                {
                  "label": "1. 非常に良い",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば良い",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば悪い",
                  "coding": "4"
                },
                {
                  "label": "5. 非常に悪い",
                  "coding": "5"
                }
              ],
              "name": "3."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "統制変数1"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際情勢・海外経験についての質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. あなたは、日韓間に存在する歴史問題は、今後の日韓関係においてどの程度の障害だと思いますか。",
              "options": [
                {
                  "label": "1. そもそもあまり大きな問題ではない",
                  "coding": "1"
                },
                {
                  "label": "2. 解決してきており、大きな障害ではなくなってきた",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. ある程度解決したが、依然大きな問題である",
                  "coding": "4"
                },
                {
                  "label": "5. ほとんど解決しておらず、決定的に大きな問題である",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. あなたは、日米間に存在する歴史認識や基地問題などの課題は、今後の日米関係においてどの程度の障害だと思いますか。",
              "options": [
                {
                  "label": "1. そもそもあまり大きな問題ではない",
                  "coding": "1"
                },
                {
                  "label": "2. 解決してきており、大きな障害ではなくなってきた",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. ある程度解決したが、依然大きな問題である",
                  "coding": "4"
                },
                {
                  "label": "5. ほとんど解決しておらず、決定的に大きな問題である",
                  "coding": "5"
                }
              ],
              "name": "5."
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. あなたは、日中関係に存在する歴史問題や領土・安全保障の課題は、今後の日中関係においてどの程度の障害だと思いますか。",
              "options": [
                {
                  "label": "1. そもそもあまり大きな問題ではない",
                  "coding": "1"
                },
                {
                  "label": "2. 解決してきており、大きな障害ではなくなってきた",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. ある程度解決したが、依然大きな問題である",
                  "coding": "4"
                },
                {
                  "label": "5. ほとんど解決しておらず、決定的に大きな問題である",
                  "coding": "5"
                }
              ],
              "name": "6."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "統制変数2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "国際情勢・海外経験についての質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. あなたは、普段、国際ニュース（アメリカ・中国・韓国などの政治や社会情勢）にどの程度関心を持っていますか。",
              "options": [
                {
                  "label": "1. 非常に関心がある",
                  "coding": "1"
                },
                {
                  "label": "2. どちらかといえば関心がある",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. どちらかといえば関心がない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く関心がない",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": false,
              "type": "checkbox",
              "label": "8. あなたは、これまでに海外へ行ったことがありますか。（複数選択可）",
              "options": [
                {
                  "label": "1. アメリカへ行ったことがある",
                  "coding": "1"
                },
                {
                  "label": "2. 中国へ行ったことがある",
                  "coding": "2"
                },
                {
                  "label": "3. 韓国へ行ったことがある",
                  "coding": "3"
                },
                {
                  "label": "4. その他の国へ行ったことがある",
                  "coding": "4"
                },
                {
                  "label": "5. 行ったことがない",
                  "coding": "5"
                }
              ],
              "name": "8."
            },
            {
              "required": false,
              "type": "checkbox",
              "label": "9. あなたは、周囲に外国人の知人・友人がいますか。（複数選択可）",
              "options": [
                {
                  "label": "1. アメリカ人の知人・友人がいる",
                  "coding": "1"
                },
                {
                  "label": "2. 中国人の知人・友人がいる",
                  "coding": "2"
                },
                {
                  "label": "3. 韓国人の知人・友人がいる",
                  "coding": "3"
                },
                {
                  "label": "4. その他の国の知人・友人がいる",
                  "coding": "4"
                },
                {
                  "label": "5. いない",
                  "coding": "5"
                }
              ],
              "name": "9."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "統制変数3"
        }
      ]
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "海外エンターテインメント・メディア利用に関する質問",
          "content": "次のページより、海外の音楽・エンターテインメントへの関わりについてお伺いします。\n近年、日本国内ではインターネットやSNS、動画配信サービスの普及に伴い、海外の音楽や映像コンテンツに日常的に接する機会が増えています。\n本調査では、その代表的な事例として日本国内で幅広く浸透しているK-POP（韓国のポップス音楽やアイドル文化）を取り上げ、普段の接触状況や受け止め方についてお伺いします。"
        },
        {
          "required": true,
          "type": "radio",
          "name": ""
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Kpopmedia"
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "海外エンターテインメント・メディア利用に関する質問",
          "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
        },
        {
          "required": true,
          "type": "radio",
          "label": "1. あなたは普段、K-POPの音楽・動画・SNSなどのコンテンツに少しでも触れることがありますか。",
          "options": [
            {
              "label": "1. ある",
              "coding": "1"
            },
            {
              "label": "2. 全くない",
              "coding": "2"
            }
          ],
          "name": "contact"
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Kpop1"
    },
    {
      "type": "lab.flow.Sequence",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
this.options.skip = this.state.contact == 2
}
      },
      "title": "KpopSequence",
      "tardy": true,
      "content": [
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "海外エンターテインメント・メディア利用に関する質問",
              "content": "以下の質問文を読んでいただき，あなたにもっとも当てはまると思う選択肢を選んで回答してください。\n回答は選択肢のボタンをチェックすることで行ってください。"
            },
            {
              "required": true,
              "type": "likert",
              "items": [
                {
                  "label": "1. 楽曲の聴取（音楽ストリーミングサービス・CD・動画サイトなど）",
                  "coding": "1"
                },
                {
                  "label": "2. 公式パフォーマンス・MVの視聴（MV、歌番組のステージ映像、ダンス練習動画など）",
                  "coding": "2"
                },
                {
                  "label": "3. 独自バラエティ・切り抜き動画の視聴（公式バラエティコンテンツ、ファンが編集・日本語字幕をつけた切り抜き動画など）",
                  "coding": "3"
                },
                {
                  "label": "4. 一般的なSNSでの投稿閲覧・情報チェック（X、Instagram、TikTok、YouTubeショート、Weiboなどにおける公式投稿や関連動画）",
                  "coding": "4"
                },
                {
                  "label": "5. ファン専用プラットフォームの利用（Weverse、bubble、fromm、ファンクラブ限定コンテンツなど、直接交流できる専用アプリでのメッセージ閲覧やライブ配信の視聴）",
                  "coding": "5"
                }
              ],
              "width": "5",
              "anchors": [
                "ほぼ毎日",
                "週に数回",
                "月に数回",
                "年に数回",
                "全く利用しない"
              ],
              "label": "2. あなたは普段、以下のK-POP関連コンテンツをどの程度の頻度で利用・視聴していますか。",
              "name": "2.-k-pop"
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. 特定の好きなK-POPアーティスト（アイドルグループやソロ歌手）はいますか。",
              "options": [
                {
                  "label": "1. 特に好きなアーティストがいる ",
                  "coding": "1"
                },
                {
                  "label": "2. 特定の1組ではないが、好きなアーティストがいくつかいる",
                  "coding": "2"
                },
                {
                  "label": "3. 特に好きなアーティストはいない",
                  "coding": "3"
                }
              ],
              "name": "3.-k-pop"
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "Kpop2"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "海外エンターテインメント・メディア利用に関する質問",
              "content": "※先ほどの質問で「K-POPのコンテンツに少しでも触れることがある」と回答された方にお伺いします。\n\nあなたが最もよく曲や動画を見聞きしたり、投稿をチェックしたりしているK-POPアーティスト（グループ内の特定のメンバー1人、またはソロアーティスト）を1名思い浮かべてください。\n※特に好きなアーティストがいない方は、テレビやSNS・動画サイトなどでよく見かけるK-POPアーティストの中から1名を思い浮かべてお答えください。\n\nその人の動画・ライブ配信を見たり、SNSやファンアプリ（Weverse・Bubbleなど）の投稿・メッセージを見たりしているときの感覚について、最も当てはまるものを1つずつお選びください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. その人が、私の存在に気づいているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. その人が、私がそこにいる（見ている）ことを知っているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. その人が、私がその人に気づいている（注目している）ことを知っているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. その人が、私がその人に注意を向けていることを知っているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. その人が、私がその人の言動に反応していることを知っているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "5."
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. その人が、私の言ったことや行動（コメントやリアクションなど）に反応してくれているように感じた。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "6."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "Kpop3"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "content": "先ほど思い浮かべたK-POPアーティスト（特定のメンバー1名、またはソロアーティスト）に対して、普段あなたが抱いている気持ちや印象について、最も当てはまるものを1つずつお選びください。",
              "title": "海外エンターテインメント・メディア利用に関する質問"
            },
            {
              "required": true,
              "type": "radio",
              "label": "1. もし実際に身近にいる関係なら、自分に関するネガティブな事柄（悩みや弱み）を、その人に正直に、包み隠さず打ち明けられると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "1."
            },
            {
              "required": true,
              "type": "radio",
              "label": "2. もし実際に身近にいる関係なら、自分自身のことについて、その人にたくさんのことを打ち明けられると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "2."
            },
            {
              "required": true,
              "type": "radio",
              "label": "3. ときどき、「自分と同じ状況だったら、その人はどうするだろう」と考えることがある。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "3."
            },
            {
              "required": true,
              "type": "radio",
              "label": "4. もし実際に身近にいる関係なら、自分に関するポジティブな事柄（嬉しいことや良い面）を、その人に正直に、包み隠さず打ち明けられると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "4."
            },
            {
              "required": true,
              "type": "radio",
              "label": "5. ときどき、その人にアドバイスを求められたらいいのにと思うことがある。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "5."
            },
            {
              "required": true,
              "type": "radio",
              "label": "6. その人は、私の友人になれるような人だと思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "6."
            },
            {
              "required": true,
              "type": "radio",
              "label": "7. その人は、外見がとても魅力的だと思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "7."
            },
            {
              "required": true,
              "type": "radio",
              "label": "8. その人は、とても整った顔立ち（かっこいい／美しい）だと思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "8."
            },
            {
              "required": true,
              "type": "radio",
              "label": "9. その人は、とても大人っぽい魅力（セクシーさ）があると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "9."
            },
            {
              "required": true,
              "type": "radio",
              "label": "10. その人は、私の理想とする外見の美しさ・かっこよさの基準に合っている。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "10."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "Kpop4"
        },
        {
          "type": "lab.html.Page",
          "items": [
            {
              "type": "text",
              "title": "海外エンターテインメント・メディア利用に関する質問",
              "content": "引き続き、同じK-POPアーティストに対して普段あなたが抱いている気持ちや印象について、最も当てはまるものを1つずつお選びください。"
            },
            {
              "required": true,
              "type": "radio",
              "label": "11. 身体的にも、感情的にも、精神的にも、その人に強く惹かれる。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "11."
            },
            {
              "required": true,
              "type": "radio",
              "label": "12. 私にとって、その人は理想の恋愛相手になり得ると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "12."
            },
            {
              "required": true,
              "type": "radio",
              "label": "13. ときどき、その人と私は運命で結ばれているのではないかと思うことがある。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "13."
            },
            {
              "required": true,
              "type": "radio",
              "label": "14. その人に、私の考えや不安、希望を知ってもらえたらいいのにと思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4, あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "14."
            },
            {
              "required": true,
              "type": "radio",
              "label": "15. その人の存在や言動は、私の気分に影響を与える。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "15."
            },
            {
              "required": true,
              "type": "radio",
              "label": "16. その人のことを心から敬愛している。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "16."
            },
            {
              "required": true,
              "type": "radio",
              "label": "17. その人のことを理想化している（完璧で憧れの存在だと思っている）。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "17."
            },
            {
              "required": true,
              "type": "radio",
              "label": "18. もし実際に身近にいる関係なら、困ったときにその人を頼りにできると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "18."
            },
            {
              "required": true,
              "type": "radio",
              "label": "19. もし実際に身近にいる関係なら、その人がつらいときに精神的な支えになってあげたいと思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "19."
            },
            {
              "required": true,
              "type": "radio",
              "label": "20. もし実際に身近にいる関係なら、その人が困ったときに私を頼りにしてくれると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "20."
            },
            {
              "required": true,
              "type": "radio",
              "label": "21. もし実際に身近にいる関係なら、自分の持っているものをその人と快く分け合えると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "21."
            },
            {
              "required": true,
              "type": "radio",
              "label": "22. もし実際に身近にいる関係なら、その人のことを完全に信頼できると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "22."
            },
            {
              "required": true,
              "type": "radio",
              "label": "23. もし実際に身近にいる関係なら、その人と温かい人間関係を築けると思う。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "23."
            },
            {
              "required": true,
              "type": "radio",
              "label": "24. その人の幸せや活躍を心から願っている。",
              "options": [
                {
                  "label": "1. 非常に当てはまる",
                  "coding": "1"
                },
                {
                  "label": "2. やや当てはまる",
                  "coding": "2"
                },
                {
                  "label": "3. どちらともいえない",
                  "coding": "3"
                },
                {
                  "label": "4. あまり当てはまらない",
                  "coding": "4"
                },
                {
                  "label": "5. 全く当てはまらない",
                  "coding": "5"
                }
              ],
              "name": "24."
            }
          ],
          "scrollTop": true,
          "submitButtonText": "次へ",
          "submitButtonPosition": "right",
          "files": {},
          "responses": {
            "": ""
          },
          "parameters": {},
          "messageHandlers": {},
          "title": "Kpop5"
        }
      ]
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "あなたご自身について",
          "content": "最後に、統計的な分析を行うため、あなたご自身のことについてお伺いします。"
        },
        {
          "required": true,
          "type": "input",
          "attributes": {
            "type": "number",
            "min": "12",
            "max": "99"
          },
          "label": "1. 年齢",
          "help": "年齢を半角数字で入力してください",
          "name": "Age"
        },
        {
          "required": true,
          "type": "radio",
          "label": "2. あなたの性別をお答えください。",
          "options": [
            {
              "label": "男性",
              "coding": "1"
            },
            {
              "label": "女性",
              "coding": "2"
            },
            {
              "label": "その他",
              "coding": "3"
            },
            {
              "label": "回答しない",
              "coding": "4"
            }
          ],
          "name": "2."
        },
        {
          "required": true,
          "type": "radio",
          "label": "3. あなたの現在の職業・身分をお答えください。",
          "options": [
            {
              "label": "中学生・高校生"
            },
            {
              "label": "大学生・大学院生"
            },
            {
              "label": "会社員・公務員"
            },
            {
              "label": "自営業・フリーランス"
            },
            {
              "label": "パート・アルバイト"
            },
            {
              "label": "その他"
            }
          ],
          "name": "3."
        }
      ],
      "scrollTop": true,
      "submitButtonText": "次へ",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "kihonn"
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "調査終了のお知らせと本研究の真の目的について",
          "content": "以上で質問はすべて終了です。最後までご協力いただき、誠にありがとうございました。"
        },
        {
          "required": true,
          "type": "text",
          "content": "本調査の冒頭では「オンラインニュースの閲覧と国際社会に対する意識に関する調査」とご説明いたしましたが、本研究の正確な目的は、「K-POPアーティストに対する親しみや愛着（パラソーシャル関係）が、韓国に関するネガティブ・ポジティブなニュース記事に触れた際の国への印象変化にどのような影響を与えるか」を検証することにあります。",
          "title": "本研究の真の目的とニュース記事についてのご説明"
        },
        {
          "required": true,
          "type": "text",
          "content": "また、調査中にご提示いたしましたニュース記事（アメリカ・韓国・中国に関する記事）は、いずれも本研究の実験のために作成した架空のニュース記事であり、実際の報道記事ではありません。あらかじめご了承くださいますようお願い申し上げます。"
        },
        {
          "required": true,
          "type": "text",
          "title": "回答データの研究利用への再同意について",
          "content": "上記の真の目的および架空記事の使用についてご理解いただいた上で、ご回答いただいたデータを卒業論文の執筆および学術目的に使用することにご同意いただけますでしょうか。\n※同意いただけない場合でも、あなたが不利益を被ることは一切ありません（「同意しない」を選択された方のデータは、分析から除外し速やかに破棄いたします）。\n\n以下のいずれかを選択し、画面下部の「回答を送信して終了する」ボタンを押してください。"
        },
        {
          "required": true,
          "type": "radio",
          "label": "回答データの研究利用に同意しますか。",
          "options": [
            {
              "label": "同意する",
              "coding": "1"
            },
            {
              "label": "同意しない",
              "coding": "2"
            }
          ],
          "name": ""
        }
      ],
      "scrollTop": true,
      "submitButtonText": "回答を送信して終了する",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Owari"
    },
    {
      "type": "lab.html.Page",
      "items": [
        {
          "type": "text",
          "title": "",
          "content": "回答の送信が完了いたしました。\nご協力いただき、誠にありがとうございました。ブラウザのタブを閉じて終了してください。"
        }
      ],
      "scrollTop": true,
      "submitButtonText": "   ",
      "submitButtonPosition": "right",
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {
        "before:prepare": function anonymous(
) {
  //check Tardy
//ファイル名をランダムIDにする
const participantID = this.random.uuid4()

//csvファイルで保存する場合
const filename = participantID + "_data.csv"
const data = study.internals.controller.datastore.exportCsv();

fetch("https://pipe.jspsych.org/api/data/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "*/*",
  },
  body: JSON.stringify({
    experimentID: "JynWmEOZkW2c",
    filename: filename,
    data: data,
  }),
});

}
      },
      "title": "End",
      "tardy": true
    }
  ]
})

// Let's go!
study.run()