import styled from 'styled-components';

export const PokedexScreenWrapper = styled.main`
    background-image: url('/assets/images/bg.jpg');
    height: 100vh;
    border:0;
    margin:0;
    background-size: cover;

    .actions_container{
        position:absolute;
        right:30px;
        top:30px;

        img{
            width:100px;
            height:50px;
        }
    }

    .title_section{
        padding:50px 0;
        margin-bottom: 50px;
        height:80px;
        display:flex;
        justify-content:center;

        h2{
            font-family:'pokemon';
            letter-spacing:3px;
            font-size:50px !important;
        }
    }

    .pokedex_container{
        padding:10px;
        //background-color:rgba(22,22,22,0.7);
        background-color:#FFFFFF;
        width:80%;
        min-height:350px;
        max-height:420px;
        overflow-y:auto;
        margin-left:auto;
        margin-right:auto;
        border-radius:8px;
    }

    .pokemon_list{
        margin:0;
        display:flex;
        flex-wrap:wrap;
        justify-content:center;
        gap:5px;
    }

    .feedback{
        margin:0;
        width:100%;
        text-align:center;
        font-weight:600;
    }

    .feedback.error{
        color:#b30021;
    }

    .action_img{
        cursor:pointer;
    }

    .shadow{
        position:absolute;
        left:0;
        right:0;
        top:0;
        bottom:0;
        background-color:rgba(0,0,0,0.7);
    }
    .modal{
        background-color:#FFFFFF;
        z-index:100;
        padding:20px;
        position:absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        display:flex;
        flex-wrap:wrap;
        gap:10px;
        width:520px;
        border-radius:12px;
        box-shadow:0 20px 40px rgba(0,0,0,0.3);

        input{
            width:45%;
            height:25px;
            border:none;
            background-color: rgb(221,221,221);
            padding:5px;
        }
        h3{
            width:100%;
            margin:0 0 10px 0;
            font-size:22px;
            text-align:center;
        }

        form{
            width:100%;
            display:flex;
            flex-wrap:wrap;
            gap:12px;
        }

        label{
            width:48%;
            display:flex;
            flex-direction:column;
            font-size:12px;
            font-weight:600;
            letter-spacing:0.5px;
            text-transform:uppercase;
            color:#555555;
            gap:6px;
        }
    }

    .close_modal{
        position:absolute;
        right:10px;
        top:10px;
        cursor:pointer;
    }

    .btn_container{
        width:100%;
        display:flex;
        justify-content:flex-end;
        gap:12px;
        margin:10px 0 0 0;

        button{
            border:none;
            color:white;
            padding:5px 15px;
            background-color: #385226;
            cursor:pointer;
        }

        button:disabled{
            opacity:0.6;
            cursor:not-allowed;
        }
    }

`;

export default PokedexScreenWrapper;
